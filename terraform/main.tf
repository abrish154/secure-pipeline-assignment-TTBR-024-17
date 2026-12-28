variable "subnet_id" {
  type = string
}

resource "aws_security_group" "web" {
  name        = "web-sg"
  description = "Allow HTTPS from the internal network only"

  ingress {
    description = "Internal HTTPS"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["10.0.0.0/16"]
  }
}

resource "aws_network_interface" "web" {
  subnet_id       = var.subnet_id
  security_groups = [aws_security_group.web.id]
}
