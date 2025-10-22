# Projeto de DevOps: Monitoramento e Alertas com Docker

Este projeto, desenvolvido para a disciplina Teste e Manutenção de Software, implementa um ambiente de DevOps completo para monitoramento contínuo e alertas proativos de uma aplicação web.

## Tecnologias Utilizadas

* **Aplicação:** Node.js com Express
* **Containerização:** Docker
* **Orquestração:** Docker Compose
* **Monitoramento (Coleta):** Prometheus
* **Gerenciamento de Alertas:** Alertmanager
* **Monitoramento (Visualização):** Grafana

## Como Executar o Projeto

### Pré-requisitos

* Docker
* Docker Compose

### Instruções

1.  Clone este repositório para a sua máquina.
2.  Abra um terminal na pasta raiz do projeto.
3.  Execute o seguinte comando para construir as imagens e iniciar todos os serviços em segundo plano:

    ```bash
    docker-compose up -d --build
    ```

4.  Após a execução, os seguintes serviços estarão disponíveis:
    * **Aplicação:** [http://localhost:3000](http://localhost:3000)
    * **Prometheus:** [http://localhost:9090](http://localhost:9090)
    * **Alertmanager:** [http://localhost:9093](http://localhost:9093)
    * **Grafana:** [http://localhost:4000](http://localhost:4000) (Login: admin / admin)