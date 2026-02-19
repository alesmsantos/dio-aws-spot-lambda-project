// Processa vídeos pequenos diretamente na Lambda
const AWS = require('aws-sdk');
const ffmpeg = require('ffmpeg-static');
const { exec } = require('child_process');
const fs = require('fs');
const s3 = new AWS.S3();

exports.handler = async (event) => {
    const bucket = event.Records[0].s3.bucket.name;
    const key = decodeURIComponent(event.Records[0].s3.object.key.replace(/\+/g, ' '));
    
    // Verifica tamanho do arquivo (assumindo que <300MB)
    const outputKey = `previews/${key.split('/').pop()}-480p.mp4`;
    
    // Download do S3 para /tmp
    const inputPath = `/tmp/input-${Date.now()}.mp4`;
    const outputPath = `/tmp/output-${Date.now()}.mp4`;
    
    const params = { Bucket: bucket, Key: key };
    const data = await s3.getObject(params).promise();
    fs.writeFileSync(inputPath, data.Body);
    
    // Executa FFmpeg para reduzir resolução
    await new Promise((resolve, reject) => {
        exec(`${ffmpeg} -i ${inputPath} -vf "scale=-2:480" -c:v libx264 -crf 23 -preset veryfast -c:a aac ${outputPath}`, 
            (error) => {
                if (error) reject(error);
                else resolve();
            });
    });
    
    // Upload do preview processado
    const outputContent = fs.readFileSync(outputPath);
    await s3.putObject({
        Bucket: bucket,
        Key: outputKey,
        Body: outputContent,
        ContentType: 'video/mp4'
    }).promise();
    
    // Limpeza
    fs.unlinkSync(inputPath);
    fs.unlinkSync(outputPath);
    
    return { statusCode: 200, body: 'Processado com sucesso' };
};