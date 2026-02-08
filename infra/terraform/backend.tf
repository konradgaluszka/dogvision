terraform {
  backend "s3" {
    bucket = "dogvision-tfstate"
    key    = "dogvision/terraform.tfstate"
    region = "eu-north-1"
  }
}
