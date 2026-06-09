pipeline {
    agent any

    environment {
        CONTAINER_NAME = 'football-ui'
        IMAGE_NAME     = 'football-frontend'
        NETWORK_NAME   = 'football-network'
        PORT_MAPPING   = '4200:80'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                bat "docker build --no-cache -t ${IMAGE_NAME}:latest -t ${IMAGE_NAME}:${BUILD_NUMBER} ."
            }
        }

        stage('Deploy Container') {
            steps {
                script {
                    // Ensure shared network exists
                    bat "docker network create ${NETWORK_NAME} 2>nul || ver >nul"

                    // Remove existing container if running
                    bat "docker stop ${CONTAINER_NAME} 2>nul || ver >nul"
                    bat "docker rm   ${CONTAINER_NAME} 2>nul || ver >nul"

                    // Launch new container
                    bat """
                        docker run -d ^
                            --name ${CONTAINER_NAME} ^
                            --network ${NETWORK_NAME} ^
                            -p ${PORT_MAPPING} ^
                            ${IMAGE_NAME}:latest
                    """
                }
            }
        }

    }

    post {
        success {
            echo "Football UI deployed successfully -- http://localhost:4200"
        }
        failure {
            echo "Football UI pipeline failed. Check the logs above."
        }
    }
}
