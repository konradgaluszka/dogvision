variable "aws_region" {
  type        = string
  description = "AWS region to deploy into."
}

variable "bucket_name" {
  type        = string
  description = "S3 bucket name."
}

variable "tags" {
  type        = map(string)
  description = "Tags to apply to resources."
  default     = {}
}

variable "cloudfront_price_class" {
  type        = string
  description = "CloudFront price class."
  default     = "PriceClass_100"
}

variable "domain_name" {
  type        = string
  description = "Primary domain name for CloudFront (e.g., dogvision.pl)."
}

variable "subject_alternative_names" {
  type        = list(string)
  description = "Additional domain names for the ACM certificate."
  default     = []
}

variable "acm_validation_record_fqdns" {
  type        = list(string)
  description = "FQDNs for ACM DNS validation records (set after creating the cert)."
}
