resource "aws_s3_bucket" "dogvision" {
  bucket = var.bucket_name

  tags = var.tags
}

resource "aws_s3_bucket_public_access_block" "dogvision" {
  bucket = aws_s3_bucket.dogvision.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}
