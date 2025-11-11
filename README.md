# AWS Lightsail VPS with CDK TypeScript

This project creates a minimal AWS Lightsail VPS instance using AWS CDK and TypeScript.

## Instance Configuration

- **Bundle**: `nano_3_0` (smallest available)
  - 512 MB RAM
  - 1 vCPU
  - 20 GB SSD
- **Blueprint**: Amazon Linux 2023
- **Cost**: Starting at $3.50/month (check current pricing)

## Prerequisites

1. AWS Account with configured credentials
2. Node.js 18+ installed
3. AWS CDK CLI installed globally (optional):
   ```bash
   npm install -g aws-cdk
   ```

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure AWS credentials:

   ```bash
   aws configure
   ```

3. Bootstrap CDK (first time only in your AWS account/region):
   ```bash
   npx cdk bootstrap
   ```

## Deployment

1. Review the changes that will be deployed:

   ```bash
   npm run diff
   ```

2. Deploy the stack:

   ```bash
   npm run deploy
   ```

3. The output will show:
   - Instance name
   - Availability zone

## Customization

Edit `lib/lightsail-stack.ts` to customize:

- **Region**: Change in `bin/lightsail.ts` (default: `us-east-1`)
- **Instance name**: Modify `instanceName` property
- **Blueprint**: Available options include:
  - `amazon_linux_2023`
  - `ubuntu_22_04`
  - `debian_12`
  - `centos_stream_9`
- **Bundle size**: Available bundles (check pricing):
  - `nano_3_0` - 512 MB, 1 vCPU (cheapest)
  - `micro_3_0` - 1 GB, 1 vCPU
  - `small_3_0` - 2 GB, 1 vCPU
  - `medium_3_0` - 4 GB, 2 vCPU
  - And larger...

## Available Commands

- `npm run build` - Compile TypeScript to JavaScript
- `npm run watch` - Watch for changes and compile
- `npm run diff` - Compare deployed stack with current state
- `npm run deploy` - Deploy the stack to AWS
- `npm run synth` - Synthesize CloudFormation template

## Connecting to Your Instance

After deployment, connect via AWS Console or CLI:

1. Via AWS Console:
   - Go to Lightsail in AWS Console
   - Find your instance and use the browser-based SSH

2. Via SSH key (after configuring):
   ```bash
   ssh -i /path/to/key.pem ec2-user@<instance-public-ip>
   ```

## Cleanup

To delete the instance and avoid charges:

```bash
npx cdk destroy
```

## Cost Optimization

- The `nano_3_0` bundle is the most cost-effective option
- First month includes free tier benefits (if eligible)
- Data transfer is included in the bundle price
- Static IP addresses are free when attached to an instance

## Notes

- Lightsail instances are region-specific
- The availability zone is set to `<region>a` by default
- You can add SSH key pairs, static IPs, and storage in the stack
- For production, consider adding user data scripts for initial setup

## Learn More

- [AWS CDK Documentation](https://docs.aws.amazon.com/cdk/)
- [AWS Lightsail Pricing](https://aws.amazon.com/lightsail/pricing/)
- [Lightsail Blueprints](https://lightsail.aws.amazon.com/ls/docs/en_us/articles/compare-options-choose-lightsail-instance-image)
