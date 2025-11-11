#!/usr/bin/env node
import "source-map-support/register";
import * as cdk from "aws-cdk-lib";
import { LightsailStack } from "../lib/lightsail-stack";

const app = new cdk.App();

new LightsailStack(app, "LightsailStack", {
  // Specify your AWS region here
  // Common options: us-east-1, us-west-2, ap-northeast-1, etc.
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION || "ap-northeast-1",
  },

  description: "Minimal AWS Lightsail VPS instance",
});
