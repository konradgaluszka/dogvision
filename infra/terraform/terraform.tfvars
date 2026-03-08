aws_region  = "eu-central-1"
bucket_name = "dogvision-s3"
domain_name = "dogvision.pl"

subject_alternative_names = ["www.dogvision.pl"]

tags = {
  project = "dogvision"
  env     = "dev"
}

# Set this after adding ACM DNS validation records at your DNS provider.
 acm_validation_record_fqdns = [
    "_e9617633c3b248d540a665b0c5511a2f.dogvision.pl.",
    "_15b2f2b02d793e5d1595475e02134f95.www.dogvision.pl."
  ]
