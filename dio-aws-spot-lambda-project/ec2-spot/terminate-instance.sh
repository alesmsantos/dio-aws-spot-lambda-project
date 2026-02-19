#!/bin/bash
# Script para detectar notificação de término e salvar estado

while true; do
    # Verifica metadados de término
    if curl -s http://169.254.169.254/latest/meta-data/spot/termination-time | grep -q .*T.*Z; then
        echo "Instância será terminada em 2 minutos. Salvando estado..."
        
        # Salva progresso no S3
        aws s3 cp /mnt/ramdisk/progress.json s3://meu-bucket-progresso/
        
        # Notifica SQS para reprocessamento se necessário
        aws sqs send-message --queue-url https://sqs... --message-body "{\"instance\":\"$instance_id\",\"progress\":\"saved\"}"
        
        sleep 60 # Aguarda término programado
    fi
    sleep 5
done