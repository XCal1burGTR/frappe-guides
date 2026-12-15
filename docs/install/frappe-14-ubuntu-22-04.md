---
title: Frappe / ERPNext 14 on Ubuntu 22.04
sidebar_position: 1
---

# Frappe 14 installation guide (Ubuntu 22.04 LTS)

Install Frappe Framework version 14 and ERPNext on a clean Ubuntu 22.04 LTS server.

## Prerequisites

- **OS:** Ubuntu 22.04 LTS
- **User:** a non-root user with sudo privileges (do not install Frappe as root)

## 1. Update and upgrade packages

```bash
sudo apt-get update -y
sudo apt-get upgrade -y
```

## 2. Install Git and Python tools

Ubuntu 22.04 ships Python 3.10, which is what version 14 expects.

```bash
sudo apt-get install git -y
sudo apt-get install python3-dev python3-setuptools python3-pip python3-venv -y
```

:::note Changed from the original guide
The original installed `python3.12-venv`, which does not exist on Ubuntu 22.04. `python3-venv` installs the right package for the system Python.
:::

## 3. Install MariaDB

```bash
sudo apt-get install software-properties-common -y
sudo apt install mariadb-server -y
```

### Secure the installation

```bash
sudo mysql_secure_installation
```

Answer the prompts like this:

| Prompt | Answer |
|---|---|
| Enter current password for root | Press **Enter**. A fresh install has no password. |
| Switch to unix_socket authentication | **Y** |
| Change the root password | **Y**, then choose a strong password |
| Remove anonymous users | **Y** |
| Disallow root login remotely | **N** |
| Remove test database | **Y** |
| Reload privilege tables | **Y** |

:::warning Remember the MariaDB root password
`bench new-site` asks for it in step 8. It is the database root password, not your SSH or Ubuntu password.
:::

### Configure MariaDB

```bash
sudo nano /etc/mysql/my.cnf
```

Add this at the end of the file:

```ini
[mysqld]
character-set-client-handshake = FALSE
character-set-server = utf8mb4
collation-server = utf8mb4_unicode_ci

[mysql]
default-character-set = utf8mb4
```

Save and exit (Ctrl+O, Enter, Ctrl+X), then restart:

```bash
sudo service mysql restart
```

## 4. Install Redis

```bash
sudo apt-get install redis-server -y
```

## 5. Install Node.js and Yarn

Frappe 14 was written against Node 16. Newer Node (18) is also used with it, but this guide keeps 16.

```bash
sudo apt install curl -y

# Install nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

Close and reopen the terminal (or run `source ~/.bashrc`) so `nvm` is available, then:

```bash
nvm install 16
npm install -g yarn
```

:::note Changed from the original guide
- The nvm command in the original was pasted as broken Markdown link text and would fail. The line above is the plain command.
- `sudo apt install npm` and `sudo npm install -g yarn` are removed. They install a second, system-wide Node next to the nvm one. Use the npm that comes with nvm, without `sudo`.
:::

## 6. Install wkhtmltopdf

Needed for PDF output (print formats, invoices).

```bash
sudo apt-get install xvfb libfontconfig wkhtmltopdf -y
```

:::caution Check your PDFs
Frappe has historically asked for the *patched Qt* build of wkhtmltopdf 0.12.x. The apt package may not be that build. If PDF headers, footers or margins look wrong after install, install the patched package from the wkhtmltopdf project instead. This has not been tested for this guide.
:::

## 7. Install Frappe Bench

```bash
sudo -H pip3 install frappe-bench
```

## 8. Initialize bench and create a site

Create the bench. `frappe-bench` is the folder name, change it if you like.

```bash
bench init --frappe-branch version-14 frappe-bench
cd frappe-bench
```

Create a site. Replace `[site-name]` with your site name, for example `site1.local`.

```bash
bench new-site [site-name]
```

Make it the default site:

```bash
bench use [site-name]
```

:::note Changed from the original guide
The original command was `bench init frappe-bench --frappe-branch version-14 [folder_name]`, which names the folder twice. The `chmod -R o+rx /home/[user]` step moved to [Post-installation configuration](../post-install/configuration#2-production-setup-ubuntu-server-only), since only production (nginx) needs it.
:::

## 9. Install ERPNext and HRMS

```bash
# Download the apps
bench get-app --branch version-14 payments
bench get-app --branch version-14 erpnext
bench get-app --branch version-14 hrms

# Install them on the site
bench --site [site-name] install-app erpnext
bench --site [site-name] install-app hrms
```

## 10. Start the server

```bash
bench start
```

Open `http://localhost:8000` (or `http://<server-ip>:8000`). Log in as `Administrator` with the password you set in `bench new-site`.

`bench start` is for development. For a real server, continue with [Post-installation configuration](../post-install/configuration).

## Still to verify

- A full run on a clean Ubuntu 22.04 server.
- That `payments` has a `version-14` branch on the day you install. If `bench get-app` says the branch is missing, drop `--branch version-14` for that app.
