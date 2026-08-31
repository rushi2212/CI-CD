

resource "aws_instance" "app_server" {
  ami           = "ami-01a00762f46d584a1"
  instance_type = "t2.micro"


  vpc_security_group_ids = [
    "sg-009c36611d37c81ae"
  ]


  tags = {
    Name = "Rushikesh-Terraform-EC2"
  }
}