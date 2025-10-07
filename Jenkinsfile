pipeline {
    agent any
    
    environment {
        DISCORD_WEBHOOK = 'https://discordapp.com/api/webhooks/1425147943224213556/sF_OO-JoPcnPzQRobFA0yP26vGPZMH9fxE4y_Hl28BoPhQDz2Vs8Xt-mLJ5Mgi6RruHu'
    }
    
    stages {
        stage('Checkout') {
            steps {
                echo "Checking out branch: ${env.BRANCH_NAME}"
            }
        }
        
        stage('Install Dependencies') {
            steps {
                sh 'npm --version'
                echo "Dependencies checked"
            }
        }
        
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
        
        stage('Build') {
            steps {
                sh 'npm start'
            }
        }
    }
    
    post {
        success {
            script {
                sh """
                curl -H "Content-Type: application/json" \
                -X POST \
                -d '{
                    "content": "✅ **BUILD SUCCESS**",
                    "embeds": [{
                        "title": "Jenkins Build Successful",
                        "description": "Branch: **${env.BRANCH_NAME}**\\nBuild: #${env.BUILD_NUMBER}",
                        "color": 3066993,
                        "fields": [
                            {
                                "name": "Job",
                                "value": "${env.JOB_NAME}",
                                "inline": true
                            },
                            {
                                "name": "Status",
                                "value": "SUCCESS ✓",
                                "inline": true
                            }
                        ],
                        "timestamp": "'"\$(date -u +%Y-%m-%dT%H:%M:%S.000Z)"'"
                    }]
                }' \
                ${DISCORD_WEBHOOK}
                """
            }
        }
        
        failure {
            script {
                sh """
                curl -H "Content-Type: application/json" \
                -X POST \
                -d '{
                    "content": "❌ **BUILD FAILED**",
                    "embeds": [{
                        "title": "Jenkins Build Failed",
                        "description": "Branch: **${env.BRANCH_NAME}**\\nBuild: #${env.BUILD_NUMBER}",
                        "color": 15158332,
                        "fields": [
                            {
                                "name": "Job",
                                "value": "${env.JOB_NAME}",
                                "inline": true
                            },
                            {
                                "name": "Status",
                                "value": "FAILED ✗",
                                "inline": true
                            }
                        ],
                        "timestamp": "'"\$(date -u +%Y-%m-%dT%H:%M:%S.000Z)"'"
                    }]
                }' \
                ${DISCORD_WEBHOOK}
                """
            }
        }
    }
}
