#!/bin/bash
# Script executado quando a instância Spot inicia

# Instala dependências
apt-get update
apt-get install -y ffmpeg awscli jq

# Cria diretório de trabalho RAM (mais rápido)
mkdir -p /mnt/ramdisk
mount -t tmpfs -o size=2G tmpfs /mnt/ramdisk

# Baixa script de processamento
aws s3 cp s3://meu-bucket-scripts/ec2-spot/process-video.sh /usr/local/bin/
chmod +x /usr/local/bin/process-video.sh

# Executa processamento
/usr/local/bin/process-video.sh

# Auto-destruição após conclusão
instance_id=$(curl -s http://169.254.169.254/latest/meta-data/instance-id)
aws ec2 terminate-instances --instance-ids $instance_id