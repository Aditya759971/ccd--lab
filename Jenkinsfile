pipeline {
  agent any

  environment {
    IMAGE_NAME = "simple-app"
    CONTAINER_NAME = "simple_app_container"
    HOST_PORT = "9090"
    CONTAINER_PORT = "80"
  }

  stages {
    stage('Checkout') {
      steps {
        git url: 'git@github.com:yourusername/simple-app.git', credentialsId: 'github-ssh'
      }
    }

    stage('Test (in Node container)') {
      steps {
        // Run tests inside official node image, mounting workspace
        sh """
          docker run --rm -v "\$WORKSPACE":/workspace -w /workspace node:18-alpine sh -c 'npm install && npm run test'
        """
      }
    }

    stage('Build Docker Image') {
      steps {
        script {
          // tag with build number for traceability
          def img = docker.build("${IMAGE_NAME}:build-${env.BUILD_NUMBER}")
        }
      }
    }

    stage('Deploy') {
      steps {
        script {
          // stop & remove existing container if present
          sh """
            if [ \$(docker ps -q -f name=${CONTAINER_NAME}) ]; then
              docker stop ${CONTAINER_NAME} || true
            fi
            if [ \$(docker ps -aq -f name=${CONTAINER_NAME}) ]; then
              docker rm ${CONTAINER_NAME} || true
            fi
            docker run -d --name ${CONTAINER_NAME} -p ${HOST_PORT}:${CONTAINER_PORT} ${IMAGE_NAME}:build-${env.BUILD_NUMBER}
          """
        }
      }
    }
  }

  post {
    success {
      echo "Pipeline succeeded. App should be at http://<EC2-IP>:\${HOST_PORT}"
    }
    failure {
      echo "Pipeline failed."
    }
  }
}
