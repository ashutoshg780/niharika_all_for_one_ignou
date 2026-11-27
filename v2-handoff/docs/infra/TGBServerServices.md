# TGB Servers: Hardware, Software, Service Links

Two private home servers running headless Debian 13. Manage them from a browser. No passwords or tokens are stored in this file.

Access rule: the `*.tgbagupta.com` service names below work **only while Tailscale is ON** on the device (same account as the servers). They are not public. LAN addresses work only on the home network.

---

## 1. Hardware

| | Laptop: `tgb-server-1001` | Desktop: `tgb-server-1002` |
|---|---|---|
| Model | Dell Inspiron 1440 | Gigabyte H61M-S board |
| CPU | Intel Pentium T4400, 2 cores | Intel Pentium G620, 2 cores, 2.6 GHz (AVX support **not verified**, likely none) |
| RAM | 3.8 GiB usable | 8 GB (7.6 GiB usable) |
| Disk | 128 GB SATA SSD | About 256 GB SATA SSD |
| Boot mode | Legacy BIOS | UEFI |
| Wired NIC | `enp9s0` (100 Mbps class) | `enp2s0` (1 Gbps) |
| Wi-Fi / Bluetooth | Wi-Fi BCM4312 working but not connected; no Bluetooth detected | Not used |
| LAN IP (static) | `192.168.1.200` | `192.168.1.201` |
| Tailscale IP | `100.76.148.103` | `100.122.140.52` |
| Role | Light services | Main node (Docker, future AI / face API) |

Network: Excitel ISP, dynamic public IP, router admin locked by ISP. Gateway `192.168.1.1`, DNS `1.1.1.1` / `8.8.8.8`. No router port-forwarding is used.

---

## 2. Software

| Component | Laptop | Desktop |
|---|---|---|
| OS | Debian 13 "trixie", kernel 6.12.113, headless | same |
| Admin panel | Cockpit 337 (port 9090) | Cockpit 337 (port 9090) |
| Docker | **Not installed** (removed) | Docker 26.1.5 + docker-compose 2.26.1 |
| Portainer CE | Not installed | Running in Docker (port 9443) |
| Filebrowser | v2.63.23 native binary, systemd service `filebrowser`, root `/srv/files` (port 8080) | Docker container, root `/srv/files` (port 8080) |
| Reverse proxy | Caddy (custom build with Cloudflare DNS plugin), systemd service `caddy` | same |
| VPN | Tailscale 1.104.1 | Tailscale 1.104.1 |
| Firewall | UFW: ports 22, 9090, 8080 from `192.168.1.0/24`; 80/443 on `tailscale0` | Same plus 9443 from `192.168.1.0/24` |
| Network config | `/etc/network/interfaces` (static IP), `resolvconf` | same |
| Compose project | n/a | `/opt/tgb-stack/docker-compose.yml` |

Other: Windows PC `ashusaipc` (`100.110.138.40`) is on the same Tailscale account. DNS for `tgbagupta.com` is on Cloudflare, with grey-cloud (DNS only) wildcard records `*.server.1001` and `*.server.1002` pointing to the Tailscale IPs. Existing public sites `admin.`, `app.`, `uat.` on `tgbagupta.com` are hosted elsewhere and are unrelated to these servers.

---

## 3. Service links

### Private HTTPS names (Tailscale ON required)

| Service | Laptop (`server.1001`) | Desktop (`server.1002`) |
|---|---|---|
| Cockpit | https://cockpit.server.1001.tgbagupta.com | https://cockpit.server.1002.tgbagupta.com |
| Filebrowser | https://files.server.1001.tgbagupta.com | https://files.server.1002.tgbagupta.com |
| Portainer | not installed | https://portainer.server.1002.tgbagupta.com |

### Home LAN direct (certificate warning is normal for Cockpit and Portainer)

| Service | Laptop | Desktop |
|---|---|---|
| Cockpit | https://192.168.1.200:9090 | https://192.168.1.201:9090 |
| Filebrowser | http://192.168.1.200:8080 | http://192.168.1.201:8080 |
| Portainer | not installed | https://192.168.1.201:9443 |
| SSH | `ssh ashutosh@192.168.1.200` | `ssh ashutosh@192.168.1.201` |

### Logins
- Cockpit and SSH: user `ashutosh` (admin through `sudo`).
- Filebrowser: user `admin` (password set by the owner, 12+ characters).
- Portainer: user `admin` (password set by the owner, 12+ characters).

### Adding a new service
Add one block to `/etc/caddy/Caddyfile` on that server (for example `newapp.server.1002.tgbagupta.com`) and reload Caddy. No new DNS record is needed, because the wildcard covers it.
