#!/usr/bin/env bash
# Installs Docker, Node.js 24 and Jenkins on Ubuntu. Run with: sudo bash setup-ec2.sh
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive

apt-get update -q
apt-get install -yq ca-certificates curl gnupg git docker.io openjdk-21-jre-headless fontconfig

install -d -m 0755 /etc/apt/keyrings
curl -fsSL https://deb.nodesource.com/gpgkey/nodesource.gpg.key | gpg --dearmor --yes -o /etc/apt/keyrings/nodesource.gpg
echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_24.x nodistro main" > /etc/apt/sources.list.d/nodesource.list
curl -fsSL https://pkg.jenkins.io/debian-stable/jenkins.io-2026.key -o /etc/apt/keyrings/jenkins.asc
echo "deb [signed-by=/etc/apt/keyrings/jenkins.asc] https://pkg.jenkins.io/debian-stable binary/" > /etc/apt/sources.list.d/jenkins.list

apt-get update -q
apt-get install -yq nodejs jenkins

# Jenkins runs docker commands, so it needs the docker group
usermod -aG docker jenkins
systemctl enable --now docker jenkins
systemctl restart jenkins
