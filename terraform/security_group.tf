resource "aws_security_group" "app_sg" {
  name        = "rushikesh-app-sg"
  description = "Security group for application"

  ingress {

    description = "SSH"
    from_port   = 22
    to_port     = 22

    protocol    = "tcp"
    cidr_blocks = ["152.58.32.159/32"]
  }


  ingress {
    description = "Frontend"
    from_port   = 3000
    to_port     = 3000

    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {

    description = "Backend"
    from_port   = 5000
    to_port     = 5000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }


  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"

    cidr_blocks = ["0.0.0.0/0"]
  }
}