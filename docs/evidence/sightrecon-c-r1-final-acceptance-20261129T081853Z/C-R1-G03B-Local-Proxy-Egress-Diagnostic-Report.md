# C-R1-G03B：本地 SOCKS5 / Xray 出站只读诊断报告

## 结论

**总体结论：BLOCKED**

本地 v2rayN / Xray、SOCKS5 监听、greeting、配置路由和本地连接保持均正常；
对 `158.220.75.243:22` 的唯一一次受控观察再次得到 SOCKS CONNECT `0x00`，
但随后 30 秒内 SSH Banner 为 0 字节。未达到进入 G03C 的 SSH 恢复条件。

**根因判断：INCONCLUSIVE**

现有证据只能把问题边界推进到“本地 SOCKS/Xray 入站正常，请求已被 Xray 接受并
保持 30 秒，但未收到目标应用层响应”。由于 Hysteria 的远端 TCP 拨号不在本机
形成可归属的目标 TCP socket，且没有可用的 access/error 日志，无法证明问题发生在
代理上游隧道还是目标 VPS 的 SSH 服务侧。本轮不作无证据根因判定。

## 执行环境与边界

- 执行时间：2026-12-05 约 21:24–21:28（Asia/Singapore，UTC+8）。
- 本地用户：`ubuntu`（UID 1000），宿主机图形会话 `session 3` / `seat0` 活跃。
- 诊断对象：`127.0.0.1:10808` 到 `158.220.75.243:22` 的现有代理路径。
- R1 工作区未被用于读取/测试，亦未修改；最终只读确认 HEAD 仍为
  `1482b942fd8f2962a1b97414524521076d0bf727`。
- 未执行 VPS 登录、认证或主机密钥核验。
- 未修改代理配置、系统代理、DNS、路由、防火墙或 SSH；未启停代理服务。
- 未更换节点、端口、IP、私钥，未直连 VPS，未安装依赖，未上传/下载或同步文件。
- 节点端点、认证字段、私钥及订阅信息均未写入本报告。

### 进程视图说明

Codex 命令环境使用独立 PID namespace，直接执行 `ps` 只能看到 sandbox 自身，
而网络 namespace 与宿主共享。因此“sandbox 看不到代理 PID”不能作为代理未运行
的证据。

本轮通过宿主用户 D-Bus / systemd user manager 获取真实进程，并运行了几个
立即退出的只读 `oneshot` 临时诊断单元；单元均使用 `--collect` 清理，没有启停
或修改 v2rayN/Xray 单元。以下进程、父进程、启动时间和监听归属均来自宿主观测。

## 1. 代理进程、监听端口及配置文件身份

| 项目 | 宿主观测结果 |
|---|---|
| v2rayN GUI | PID 5240，PPID 1626（systemd user manager），命令 `/opt/v2rayN/v2rayN` |
| v2rayN 状态 | 运行中；systemd scope `app-gnome-v2rayN-5240.scope` 为 `active/running` |
| Xray 核心 | PID 6489，PPID 5240，运行中 |
| Xray 命令 | `/home/ubuntu/.local/share/v2rayN/bin/xray/xray run -c config.json` |
| Xray 工作目录 | `/home/ubuntu/.local/share/v2rayN/binConfigs` |
| Xray 版本 | `Xray 26.7.28 ... ced1f55 (go1.26.5 linux/amd64)` |
| SOCKS 监听 | `127.0.0.1:10808`，`LISTEN`，归属 `xray` PID 6489，fd 3 |

关键时间点：

| 事件 | 时间（UTC+8） |
|---|---|
| v2rayN scope 进入 active | 2026-12-05 17:43:54.213 |
| GUI 日志记录 v2rayN 启动 | 2026-12-05 17:43:55.312 |
| 活动配置文件写入 | 2026-12-05 17:43:56.350 |
| Xray 核心进程启动 | 2026-12-05 17:43:56.468 |

活动配置文件身份：

```text
/home/ubuntu/.local/share/v2rayN/binConfigs/config.json
size=4225 bytes
inode=10888882
mtime=2026-12-05 17:43:56.350465977 +08:00
```

该路径不是仅凭固定目录推测：Xray 的实际工作目录是 `binConfigs`，实际启动参数为
`-c config.json`，且配置在核心启动前约 118 ms 写入。诊断结束后，PID、监听归属、
配置文件 mtime/size/inode 均未变化。

安全结构摘要：

```text
inbound: mixed, 127.0.0.1:10808, tag=socks
outbounds: tag=proxy  (protocol=hysteria)
           tag=direct (protocol=freedom)
           tag=block  (protocol=blackhole)
log.loglevel=warning
log.access/error: 未配置文件路径
```

上游端点与认证字段已脱敏，未进入本报告。

## 2. 目标流量路由证据

活动配置的 `routing.domainStrategy` 为 `AsIs`。目标使用 IPv4 字面地址和 TCP 22，
不存在由本机 DNS 解析目标域名的问题。按配置规则顺序核对：

1. UDP/443 命中 `block`；目标为 TCP/22，不命中。
2. `geoip:private` 命中 `direct`；目标为公网地址，不命中。
3. `geosite:private` 命中 `direct`；目标为 IP 字面值，不命中。
4. `port=0-65535` 的兜底规则命中 `proxy`；TCP/22 命中此规则。
5. 后续 direct DNS / proxy DNS 规则只按 inbound tag 工作，不适用于本次
   `socks` inbound。

因此，**静态路由证据明确显示 `158.220.75.243:22` 应命中 `proxy` 出站**。
配置中没有针对该目标的直连、阻断或特定端口例外。

这一结论是配置级证据，不是运行时 access-log 证据：当前 `loglevel=warning`，
未启用可持久化的 access log，也没有把单次 CONNECT 的目标路由写入 GUI 日志。

## 3. 相关日志及连接状态

### GUI / 核心日志

- GUI 日志 `guiLogs/2026-12-05.txt` 正常记录了 v2rayN 启动、核心文件权限设置、
  GUI 窗口关闭和更新检查。
- 日志中的 system proxy Interaction 异常和 `SESSION_MANAGER` 提示属于 GUI/会话
  初始化问题；没有证据表明它们导致本次 SOCKS 隧道 Banner 为 0。
- GUI 日志中没有 `158.220.75.243`、该目标连接或 SSH Banner 超时相关记录。
- v2rayN 数据目录内未找到持久化 Xray access/error 日志，也没有可关联本次目标的
  核心错误记录。
- Xray 的 stdout/stderr 是指向 GUI 的管道；核心没有可安全读取的独立日志文件。
- 测试前后 GUI 日志均为 3062 bytes、mtime `17:44:55.185867`、内容哈希一致。
- 用户 journal 没有看到本次目标连接的 Xray 错误；仅有 v2rayN GUI 启动及一个
  与目标无关的会话提示。

### 宿主 Xray 连接状态

- 宿主 `ss` 可看到 Xray 拥有一个 Hysteria 所需的无对端 UDP 套接字，但该 socket
  的 peer 为通配值，不能把单次隧道请求映射为独立的上游 5 元组。
- 受控连接期间，Xray 端 `127.0.0.1:10808 -> 127.0.0.1:56488` 的 TCP 连接保持
  `ESTABLISHED`，证明核心确实接受并保留了该本地 SOCKS 流。
- 远端 Hysteria 服务器代为拨号目标 TCP，因此本机无法直接看到目标
  `158.220.75.243:22` 的三向握手。
- 没有观察到可归属该请求的新上游 TCP 连接；Hysteria 使用 UDP/QUIC 多路复用，
  这一限制使“上游连接是否完成”不能由普通 `ss` 单独证明。

## 4. SOCKS5 到 SSH Banner 的分阶段结果

本轮只进行了**一次**受控连接，最长等待 30 秒，没有进行多轮重试。

| 阶段 | 结果 | 证据与限定 |
|---|---|---|
| 1. 本地 SOCKS5 接受请求 | **PASS** | 连接建立于 `127.0.0.1:56488 -> 127.0.0.1:10808`；Xray 端对应 socket 为 ESTABLISHED |
| 2. 代理核心进入本次流处理 | **PASS（本地部分）** | 同一 socket 在 Xray PID 6489 下持续存在；上游隧道会话无法由 5 元组单独观测 |
| 3. 目标 TCP 连接建立 | **未证实 / INCONCLUSIVE** | 目标拨号发生在远端代理侧；SOCKS 成功回复约 0.1 ms 返回，不能据此证明远端 TCP 握手 |
| 4. SSH Banner 返回 | **FAIL** | 30 秒内 0 bytes，无 EOF |

受控观察的关键记录：

```text
local TCP accepted: PASS
SOCKS greeting:       05 00
CONNECT target:       158.220.75.243:22
CONNECT response:     05 00 00 01 7f 00 00 01 2a 38
SOCKS status:         0x00
wait window:          30.000 seconds
Banner bytes:         0
EOF:                  false
Xray local stream:    ESTABLISHED through the wait window
```

SOCKS `0x00` 快于一次公网往返，只能作为本地 Xray 接受 CONNECT 的证据。它不能替代
远端目标 TCP 握手或 SSH 应用层响应证据。

## 5. 根因判断及证据强度

### 已被证据削弱或排除的方向

- 代理 GUI/核心未运行：排除；宿主观测 PID 5240/6489 正常。
- 10808 未监听：排除；PID 6489 fd 3 正常监听。
- SOCKS greeting 失败：排除；返回 `05 00`。
- CONNECT 被本地规则阻断或直连：排除；配置的 TCP/22 兜底路由为 `proxy`。
- 本地 DNS 解析导致目标错误：排除；目标是 IPv4 literal，`domainStrategy=AsIs`。
- 本地 SOCKS 流被立即关闭：排除；30 秒等待期间仍为 ESTABLISHED。

### 仍无法区分的可能方向

1. Hysteria 上游链路在本地 Xray 接受请求后停滞、超时或未把数据回传。
2. 远端代理已经接受目标拨号，但目标 VPS 的 SSH 服务未发送 Banner，或目标路径
   对 TCP 建连/应用层数据存在静默阻塞。
3. 现有日志级别不足以暴露上游、DNS、传输层或远端拨号错误；因此没有证据选择
   上述任一方向作为根因。

证据强度：

- 对“本地 SOCKS/Xray 入站正常”为**强证据**。
- 对“目标命中 `proxy` 出站”为**中等强度的静态配置证据**，缺少 access log 对照。
- 对“代理上游健康或故障”为**弱证据/不可判定**；只能确认核心保留本地流。
- 对“目标 VPS SSH 服务状态”为**没有直接证据**。

因此根因必须标记为 **INCONCLUSIVE**，不能宣称是 VPS sshd、代理节点或
Hysteria/TLS 的确定故障。

## 6. 是否具备进入 G03C 的条件

**不具备。**

任务的 SSH 恢复条件要求先正常收到 SSH Banner。本轮 30 秒内收到 0 字节，
未开始 SSH 协议版本协商、主机密钥交换或认证，因此不得进入 VPS 身份核验或执行
下一阶段 SSH 连接方案。

## 7. 未完成项与阻塞原因

未完成：

- 证明本次请求在远端代理侧成功建立到 `158.220.75.243:22` 的 TCP 连接。
- 获取远端 Hysteria/代理侧的本次连接日志或错误。
- 区分上游隧道静默停滞与目标 SSH 服务不发送 Banner。
- 实际读取并验证 VPS 实时 SSH 主机密钥。
- SSH 公钥认证、VPS 命令执行及 R1 版本身份核验。

阻塞原因：目标应用层在现有 SOCKS/Hysteria 路径中没有返回任何 SSH Banner，
且当前允许的本地只读证据不足以定位远端阶段。没有发现可据此安全修复的明确本地
配置或运行错误，本轮按要求停止，不自行修改配置或重启服务。

## 最终状态

**BLOCKED**

本地代理路径已诊断到“接受并保持请求、但无 SSH 应用层响应”的边界；根因仍为
**INCONCLUSIVE**，不得据此无证据归因。未修改代理、SSH、DNS、路由、防火墙、
R1 工作区或 Git 状态。
