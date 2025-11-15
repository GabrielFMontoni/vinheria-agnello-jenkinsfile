pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                // Busca o código dos microsserviços no repositório Git
                git branch: 'main', url: 'https://github.com/GabrielFMontoni/vinheria-agnello-microsservicos.git'
            }
        }

        stage('Build') {
            steps {
                // Build simples solicitado na atividade
                echo 'Deploy da Vinheria Agnello - build simples executado com sucesso'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Publicando microsserviços na pasta de produção (simulação de IIS)...'

                // Cria a pasta de publicação caso não exista
                bat 'if not exist C:\\inetpub\\wwwroot\\VinheriaAgnello mkdir C:\\inetpub\\wwwroot\\VinheriaAgnello'

                // Copia o código do serviço de Cadastro de Clientes
                bat 'xcopy /E /I /Y cadastro-clientes C:\\inetpub\\wwwroot\\VinheriaAgnello\\cadastro-clientes'

                // Copia o código do serviço de Pedidos
                bat 'xcopy /E /I /Y pedidos C:\\inetpub\\wwwroot\\VinheriaAgnello\\pedidos'
            }
        }
    }

    post {
        success {
            echo 'Pipeline da Vinheria Agnello finalizado com sucesso!'
        }
        failure {
            echo 'Falha no pipeline da Vinheria Agnello. Verificar logs no Jenkins.'
        }
    }
}
