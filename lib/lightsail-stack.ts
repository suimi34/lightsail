import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as lightsail from "aws-cdk-lib/aws-lightsail";
import * as lambda from "aws-cdk-lib/aws-lambda";
import { CustomResourceConfig } from "aws-cdk-lib/custom-resources";

export class LightsailStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Set default runtime for Lambda functions that CDK automatically creates
    CustomResourceConfig.of(this).addLambdaRuntime(lambda.Runtime.NODEJS_20_X);

    // Create a Lightsail instance with minimum configuration
    // This uses the smallest available bundle (nano_3_0)
    const instance = new lightsail.CfnInstance(this, "MinimalVPS", {
      // Instance name
      instanceName: "minimal-vps",

      // Availability zone (adjust based on your region)
      availabilityZone: `${this.region}a`,

      // Blueprint - using Ubuntu 22.04
      blueprintId: "ubuntu_22_04",

      // Bundle - nano_3_0 is the smallest and cheapest option
      // 512 MB RAM, 1 vCPU, 20 GB SSD
      bundleId: "nano_3_0",

      // Optional: Add tags
      tags: [
        {
          key: "Name",
          value: "Minimal VPS",
        },
        {
          key: "Environment",
          value: "production",
        },
      ],
    });

    // Output the instance information
    new cdk.CfnOutput(this, "InstanceName", {
      value: instance.instanceName,
      description: "Lightsail instance name",
    });

    new cdk.CfnOutput(this, "AvailabilityZone", {
      value: instance.availabilityZone || "N/A",
      description: "Instance availability zone",
    });

    // Create a simple Lambda function
    const simpleLambda = new lambda.Function(this, "SimpleLambda", {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: "index.handler",
      code: lambda.Code.fromAsset("lambda"),
      description: "A simple Lambda function",
    });

    // Output Lambda function information
    new cdk.CfnOutput(this, "LambdaFunctionName", {
      value: simpleLambda.functionName,
      description: "Lambda function name",
    });

    new cdk.CfnOutput(this, "LambdaFunctionArn", {
      value: simpleLambda.functionArn,
      description: "Lambda function ARN",
    });
  }
}
