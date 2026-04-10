pipeline {
    agent any

    environment {
        DEPLOY_HOST = "DEPLOYMENT_SERVER_PRIVATE_IP"
        DEPLOY_USER = "ubuntu"
        DEPLOY_PATH = "/home/ubuntu/stackly-email"
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/YOUR_USERNAME/stackly-email-app.git'
            }
        }

        stage('Build Frontend') {
            steps {
                dir('frontend') {
                    sh '''
                        npm install
                        npm run build
                    '''
                }
            }
        }

        stage('Copy Files to Deployment Server') {
            steps {
                sshagent(credentials: ['deploy-ec2-key']) {
                    sh '''
                        rsync -az --delete -e "ssh -o StrictHostKeyChecking=no" ./ ${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}/
                    '''
                }
            }
        }

        stage('Deploy Backend and Frontend') {
            steps {
                sshagent(credentials: ['deploy-ec2-key']) {
                    sh '''
                        ssh -o StrictHostKeyChecking=no ${DEPLOY_USER}@${DEPLOY_HOST} '
                            set -e
                            cd /home/ubuntu/stackly-email/backend
                            python3 -m venv venv
                            source venv/bin/activate
                            pip install --upgrade pip
                            pip install -r requirements.txt

                            sudo mkdir -p /var/www/emailapp
                            sudo rm -rf /var/www/emailapp/*
                            sudo cp -r /home/ubuntu/stackly-email/frontend/build/* /var/www/emailapp/

                            sudo cp /home/ubuntu/stackly-email/deployment/emailapp.service /etc/systemd/system/emailapp.service
                            sudo systemctl daemon-reload
                            sudo systemctl enable emailapp
                            sudo systemctl restart emailapp

                            sudo cp /home/ubuntu/stackly-email/deployment/nginx.conf /etc/nginx/sites-available/emailapp
                            sudo ln -sf /etc/nginx/sites-available/emailapp /etc/nginx/sites-enabled/emailapp
                            sudo rm -f /etc/nginx/sites-enabled/default
                            sudo nginx -t
                            sudo systemctl restart nginx
                        '
                    '''
                }
            }
        }
    }
}
