pipeline {
    agent any

    triggers {
        githubPush()
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
                sh 'npx playwright install --with-deps chromium'
            }
        }

        // Execute @smoke tests fast on Pull Requests as a Quality Gate
        stage('PR Quality Gate (@smoke)') {
            when {
                changeRequest()
            }
            steps {
                sh 'npx playwright test --grep @smoke'
            }
        }

        // Execute full @regression suite with parallel sharding on main branch
        stage('Full Regression with Sharding (@regression)') {
            when {
                not { changeRequest() }
            }
            parallel {
                stage('Shard 1/2') {
                    steps {
                        sh 'npx playwright test --grep @regression --shard=1/2'
                    }
                }
                stage('Shard 2/2') {
                    steps {
                        sh 'npx playwright test --grep @regression --shard=2/2'
                    }
                }
            }
        }
    }

    post {
        always {
            // Merge all parallel shard blob reports into a single HTML report
            sh 'npx playwright merge-reports --reporter html ./blob-report || true'
            publishHTML(target: [
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Enterprise Report'
            ])
        }
        failure {
            echo 'Quality Gate Failed! Blocking PR merge.'
        }
    }
}
