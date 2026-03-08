resource "aws_cloudfront_origin_access_control" "dogvision" {
  name                              = "dogvision-oac"
  description                       = "OAC for Dogvision S3 origin"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_distribution" "dogvision" {
  enabled             = true
  default_root_object = "index.html"
  price_class         = var.cloudfront_price_class
  aliases             = concat([var.domain_name], var.subject_alternative_names)

  origin {
    domain_name              = aws_s3_bucket.dogvision.bucket_regional_domain_name
    origin_id                = "dogvision-s3-origin"
    origin_access_control_id = aws_cloudfront_origin_access_control.dogvision.id
  }

  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "dogvision-s3-origin"

    viewer_protocol_policy = "redirect-to-https"
    compress               = true

    forwarded_values {
      query_string = false

      cookies {
        forward = "none"
      }
    }
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    acm_certificate_arn      = aws_acm_certificate.dogvision.arn
    ssl_support_method       = "sni-only"
    minimum_protocol_version = "TLSv1.2_2021"
  }

  tags = var.tags

  depends_on = [aws_acm_certificate_validation.dogvision]
}

data "aws_iam_policy_document" "dogvision_cf_access" {
  statement {
    sid = "AllowCloudFrontRead"

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    actions = ["s3:GetObject"]

    resources = [
      "${aws_s3_bucket.dogvision.arn}/*"
    ]

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.dogvision.arn]
    }
  }
}

resource "aws_s3_bucket_policy" "dogvision" {
  bucket = aws_s3_bucket.dogvision.id
  policy = data.aws_iam_policy_document.dogvision_cf_access.json
}
