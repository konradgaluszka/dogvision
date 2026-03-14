resource "aws_acm_certificate" "dogvision" {
  provider                  = aws.us_east_1
  domain_name               = var.domain_name
  subject_alternative_names = var.subject_alternative_names
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_acm_certificate_validation" "dogvision" {
  provider                = aws.us_east_1
  certificate_arn         = aws_acm_certificate.dogvision.arn
  validation_record_fqdns = [
    for record in aws_route53_record.dogvision_acm_validation :
    record.fqdn
  ]
}

output "acm_dns_validation_records" {
  description = "DNS records to add at your DNS provider to validate the ACM cert."
  value       = aws_acm_certificate.dogvision.domain_validation_options
}
