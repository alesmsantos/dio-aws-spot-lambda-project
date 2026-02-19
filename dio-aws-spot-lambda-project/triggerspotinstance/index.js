const AWS = require('aws-sdk');
const ec2 = new AWS.EC2();

exports.handler = async (event) => {
    const bucket = event.Records[0].s3.bucket.name;
    const key = decodeURIComponent(event.Records[0].s3.object.key.replace(/\+/g, ' '));
    
    // Configuração da frota Spot
    const instanceTypes = ['c5.large', 'c5a.large', 'm5.large', 't3.large'];
    
    // Cria launch template ou usa existente
    const fleetParams = {
        TargetCapacitySpecification: {
            TotalTargetCapacity: 1,
            SpotTargetCapacity: 1,
            DefaultTargetCapacityType: 'spot'
        },
        LaunchTemplateConfigs: [
            {
                LaunchTemplateSpecification: {
                    LaunchTemplateName: 'video-processor-template',
                    Version: '$Latest'
                },
                Overrides: instanceTypes.map(type => ({
                    InstanceType: type,
                    Priority: 1
                }))
            }
        ],
        SpotOptions: {
            AllocationStrategy: 'price-capacity-optimized', // Melhor para custo-benefício [citation:7]
            InstanceInterruptionBehavior: 'terminate'
        },
        Type: 'instant',
        TagSpecifications: [{
            ResourceType: 'instance',
            Tags: [
                { Key: 'Name', Value: 'video-processor-spot' },
                { Key: 'source-bucket', Value: bucket },
                { Key: 'source-key', Value: key }
            ]
        }]
    };
    
    try {
        const result = await ec2.createFleet(fleetParams).promise();
        console.log('Frota criada:', result);
        return { statusCode: 200, body: 'Instâncias Spot lançadas' };
    } catch (error) {
        console.error('Erro:', error);
        throw error;
    }
};