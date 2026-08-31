# Jenkins CI/CD Pipeline


## Project Overview

In this project, I deployed a Flask backend and Express frontend on an AWS EC2 instance using Docker.

I used Jenkins on Windows to automate the deployment process.


## Technologies Used

* AWS EC2
* Docker
* Docker Hub
* Jenkins
* GitHub
* Flask
* Express
* Ubuntu

## Docker Images

Flask Backend:

```text
rushikesh220703/rushikesh-docker-backend:latest
```


Express Frontend:

```text
rushikesh220703/rushikesh-docker-frontend:latest
```

## Deployment

First, I connected to the EC2 instance using SSH.

```bash
ssh -i "terraform-key.pem" ubuntu@EC2_PUBLIC_IP
```


Then I pulled the Docker images:

```bash
sudo docker pull rushikesh220703/rushikesh-docker-backend:latest
sudo docker pull rushikesh220703/rushikesh-docker-frontend:latest
```


I ran the applications using Docker.

Flask:

```bash
sudo docker run -d --name flask-app -p 5000:5000 rushikesh220703/rushikesh-docker-backend:latest
```

Express:

```bash
sudo docker run -d --name express-app -p 3000:3000 rushikesh220703/rushikesh-docker-frontend:latest
```


## Jenkins Pipeline

I created two Jenkins pipelines:

* `Flask-CI-CD`
* `Express-CI-CD`

The pipelines connect to EC2 using SSH and deploy the latest Docker images.

```text
GitHub / Docker Hub
        ↓
      Jenkins
        ↓
       SSH
        ↓
      EC2
        ↓
Docker Containers
```


## Application Ports

```text
Flask   → 5000
Express → 3000
```

## Result

Both applications were successfully deployed on AWS EC2 and the Jenkins pipelines completed successfully.

