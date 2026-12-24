pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    environment {
        APP = 'inventory-api'
    }

    // A failed stage stops the pipeline, so a failing test blocks build and deploy
    stages {
        stage('Install dependencies') {
            steps {
                sh 'npm ci'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
        stage('Build Docker image') {
            steps {
                sh 'docker build -t $APP:$BUILD_NUMBER .'
            }
        }
        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f $APP || true
                    docker run -d --name $APP --restart unless-stopped -p 3000:3000 $APP:$BUILD_NUMBER
                    curl -fsS --retry 10 --retry-delay 2 --retry-all-errors http://localhost:3000/health
                '''
            }
        }
    }
}
