provider "aws" {
  region = "us-east-1"
}

resource "aws_s3_bucket" "fashion_assets" {
  bucket = "fashion-forward-assets"
  acl    = "private"
  tags = {
    Name        = "FashionAssets"
    Environment = "dev"
  }
}