resource "aws_route53_zone" "dogvision" {
  name = var.domain_name

  tags = var.tags
}

resource "aws_route53_record" "dogvision_apex_a" {
  zone_id = aws_route53_zone.dogvision.zone_id
  name    = var.domain_name
  type    = "A"

  alias {
    name                   = aws_cloudfront_distribution.dogvision.domain_name
    zone_id                = aws_cloudfront_distribution.dogvision.hosted_zone_id
    evaluate_target_health = false
  }
}

resource "aws_route53_record" "dogvision_apex_aaaa" {
  zone_id = aws_route53_zone.dogvision.zone_id
  name    = var.domain_name
  type    = "AAAA"

  alias {
    name                   = aws_cloudfront_distribution.dogvision.domain_name
    zone_id                = aws_cloudfront_distribution.dogvision.hosted_zone_id
    evaluate_target_health = false
  }
}

resource "aws_route53_record" "dogvision_www" {
  zone_id = aws_route53_zone.dogvision.zone_id
  name    = "www"
  type    = "CNAME"
  ttl     = 300
  records = [aws_cloudfront_distribution.dogvision.domain_name]
}

resource "aws_route53_record" "dogvision_acm_validation" {
  for_each = {
    for dvo in aws_acm_certificate.dogvision.domain_validation_options :
    dvo.domain_name => {
      name   = dvo.resource_record_name
      record = dvo.resource_record_value
      type   = dvo.resource_record_type
    }
  }

  zone_id = aws_route53_zone.dogvision.zone_id
  name    = each.value.name
  type    = each.value.type
  ttl     = 300
  records = [each.value.record]
}
