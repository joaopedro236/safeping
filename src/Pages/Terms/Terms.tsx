import './terms.css'
import type { Dispatch, SetStateAction } from 'react'
interface  termsInterface{
    setTerms:Dispatch<SetStateAction<boolean>>
}
export default function Terms({setTerms}:termsInterface) {
    return (
        <>
            <section className="terms">
                <button onClick={()=> setTerms(false)}>X</button>
                <h1>Termos e Políticas do SafePing</h1>
                <p>
                    Bem-vindo ao SafePing. Estes Termos e Políticas estabelecem as condições de utilização da plataforma, descrevem nossas práticas relacionadas à privacidade, ao tratamento de dados pessoais, ao uso de cookies e às medidas de segurança adotadas. Ao criar uma conta, acessar ou utilizar qualquer funcionalidade do SafePing, você declara que leu e compreendeu as condições apresentadas neste documento.
                </p>
                <p>
                    Nosso objetivo é proporcionar um ambiente de comunicação digital no qual os usuários possam conversar, compartilhar informações e manter conversas privadas com outras pessoas, utilizando recursos de autenticação, criptografia e proteção de sessões.
                </p>
                <p>
                    Recomendamos que você leia todas as seções com atenção. Caso não concorde com alguma das condições estabelecidas, deverá interromper a utilização da plataforma.
                </p>

                <h1>1. Sobre o SafePing</h1>
                <p>
                    O SafePing é uma plataforma de comunicação que permite a criação de contas, localização de perfis, troca de mensagens em tempo real e manutenção de históricos de conversas. O serviço utiliza tecnologias como React, TypeScript, Python, FastAPI, PostgreSQL e WebSockets para proporcionar uma experiência de comunicação contínua.
                </p>
                <p>
                    A plataforma disponibiliza funcionalidades de autenticação, gerenciamento de sessões, pesquisa de usuários, bloqueio de contatos, imagens de perfil, conversas individuais, indicadores de digitação e histórico de mensagens.
                </p>
                <p>
                    Algumas funcionalidades dependem de serviços externos e da disponibilidade de infraestrutura de terceiros. Por esse motivo, determinados recursos poderão sofrer alterações, limitações ou interrupções.
                </p>

                <h1>2. Aceitação dos Termos</h1>
                <p>
                    Ao utilizar o SafePing, você concorda em cumprir todas as condições descritas neste documento, incluindo as regras de utilização, as disposições sobre privacidade e as responsabilidades relacionadas ao uso da conta.
                </p>
                <p>
                    A utilização contínua da plataforma após a publicação de alterações nestes Termos poderá representar a aceitação das novas condições, respeitados os requisitos legais aplicáveis.
                </p>
                <p>
                    Caso alguma disposição seja considerada inválida ou inaplicável, as demais disposições permanecerão válidas, na medida permitida pela legislação.
                </p>

                <h1>3. Criação e Gerenciamento de Conta</h1>
                <p>
                    Para utilizar as funcionalidades que exigem autenticação, o usuário deverá criar uma conta fornecendo as informações solicitadas durante o cadastro.
                </p>
                <p>
                    As informações fornecidas deverão ser verdadeiras, completas e atualizadas. O fornecimento de informações falsas, a utilização indevida da identidade de terceiros ou a tentativa de acessar contas sem autorização são práticas proibidas.
                </p>
                <p>
                    O SafePing disponibiliza autenticação por e-mail e senha, além de integração com serviços de autenticação Google. Dependendo do método utilizado, poderão existir etapas adicionais de verificação de identidade e confirmação de endereço de e-mail.
                </p>
                <p>
                    Cada usuário é responsável pela proteção de suas credenciais, pela segurança dos dispositivos utilizados para acessar a plataforma e pelas atividades realizadas por meio de sua conta.
                </p>
                <p>
                    Caso identifique uma possível utilização não autorizada de sua conta, você deverá tomar as medidas necessárias para proteger seu acesso e entrar em contato pelo canal indicado neste documento.
                </p>

                <h1>4. Segurança das Senhas</h1>
                <p>
                    O SafePing utiliza mecanismos de proteção de credenciais para reduzir os riscos associados ao armazenamento de senhas. Durante o cadastro convencional, as senhas são processadas utilizando o algoritmo Argon2, evitando que sejam armazenadas diretamente em formato de texto legível.
                </p>
                <p>
                    As senhas são informações pessoais e confidenciais. O usuário não deverá compartilhá-las com outras pessoas nem utilizar credenciais de terceiros.
                </p>
                <p>
                    Embora sejam adotadas medidas técnicas para proteger as informações de autenticação, nenhum sistema digital pode garantir proteção absoluta contra todas as possibilidades de comprometimento.
                </p>

                <h1>5. Regras de Utilização</h1>
                <p>
                    O SafePing deverá ser utilizado exclusivamente para finalidades legítimas de comunicação. O usuário concorda em respeitar os direitos, a privacidade e a integridade de todas as pessoas que utilizam a plataforma.
                </p>
                <p>
                    É expressamente proibido utilizar o SafePing para ameaçar, perseguir, intimidar, assediar, discriminar ou prejudicar outros usuários.
                </p>
                <p>
                    Também não é permitido utilizar a plataforma para praticar fraudes, golpes, extorsão, falsidade ideológica, disseminação de conteúdo ilegal, distribuição de arquivos maliciosos ou qualquer atividade contrária à legislação aplicável.
                </p>
                <p>
                    O usuário não deverá utilizar mecanismos automatizados para realizar ações abusivas, enviar mensagens em massa, explorar vulnerabilidades ou contornar os mecanismos de proteção e limitação de requisições.
                </p>
                <p>
                    É proibido tentar acessar informações, contas, conversas, sessões ou recursos que pertençam a outros usuários sem a devida autorização.
                </p>
                <p>
                    O usuário também concorda em não realizar engenharia reversa, exploração de vulnerabilidades, ataques de negação de serviço ou qualquer tentativa deliberada de comprometer a disponibilidade, a integridade ou a confidencialidade da plataforma.
                </p>

                <h1>6. Mensagens e Responsabilidade pelo Conteúdo</h1>
                <p>
                    O SafePing permite o envio e o recebimento de mensagens de texto e mídias em conversas entre usuários. Cada usuário é integralmente responsável pelo conteúdo que produz, compartilha ou transmite por meio da plataforma, observadas as responsabilidades previstas em lei.
                </p>
                <p>
                    O SafePing não assume a autoria das mensagens enviadas pelos usuários e não garante a veracidade, a legitimidade ou a precisão das informações compartilhadas durante as conversas.
                </p>
                <p>
                    O usuário deverá respeitar os direitos autorais, os direitos de imagem, a privacidade e os demais direitos de terceiros ao compartilhar conteúdos.
                </p>
                <p>
                    O compartilhamento de informações pessoais de outras pessoas sem autorização, especialmente quando puder causar prejuízos ou violar direitos, deverá ser evitado.
                </p>
                <p>
                    As mensagens podem ser armazenadas para permitir a manutenção e a recuperação do histórico de conversas. A exclusão de uma mensagem por meio das funcionalidades disponíveis não representa necessariamente a eliminação de cópias, registros técnicos ou conteúdos que já tenham sido recebidos ou armazenados por outros participantes.
                </p>

                <h1>7. Privacidade das Conversas</h1>
                <p>
                    O SafePing busca preservar a privacidade das comunicações realizadas dentro da plataforma. Entretanto, é importante compreender que uma conversa privada não significa que o conteúdo esteja protegido contra todas as possibilidades de acesso, cópia ou divulgação.
                </p>
                <p>
                    Os destinatários poderão visualizar, copiar, registrar ou compartilhar informações recebidas. Portanto, o usuário deverá ter cuidado ao transmitir dados pessoais, informações confidenciais ou conteúdos sensíveis.
                </p>
                <p>
                    O conteúdo das mensagens textuais é criptografado por meio do algoritmo AES-GCM antes de sua persistência no banco de dados. Essa proteção busca preservar a confidencialidade e a integridade do conteúdo armazenado.
                </p>
                <p>
                    A criptografia utilizada pelo SafePing não representa criptografia de ponta a ponta, também conhecida como End-to-End Encryption ou E2EE. O servidor participa do processamento das mensagens e realiza operações de descriptografia para disponibilizar o histórico das conversas aos usuários autenticados.
                </p>
                <p>
                    Dados relacionados às conversas, como identificação dos participantes, destinatários, horários e informações necessárias para o funcionamento da plataforma, também poderão ser processados e armazenados.
                </p>

                <h1>8. Bloqueio de Usuários</h1>
                <p>
                    O SafePing disponibiliza funcionalidades de bloqueio para permitir que os usuários controlem suas interações com outras pessoas.
                </p>
                <p>
                    Ao bloquear determinado usuário, algumas interações e funcionalidades relacionadas à comunicação entre as contas poderão ser limitadas, conforme o funcionamento da plataforma.
                </p>
                <p>
                    O recurso de bloqueio não representa uma garantia de remoção de todas as informações anteriormente compartilhadas nem elimina automaticamente registros existentes no sistema.
                </p>

                <h1>9. Segurança da Plataforma</h1>
                <p>
                    A segurança é um dos aspectos considerados durante o desenvolvimento do SafePing. A plataforma utiliza mecanismos de autenticação por sessões, tokens de identificação, cookies HTTP-only, processamento seguro de senhas e criptografia de mensagens armazenadas.
                </p>
                <p>
                    Também são utilizados mecanismos de autenticação e verificação, incluindo Google reCAPTCHA, validação de sessões no backend e autenticação das conexões WebSocket.
                </p>
                <p>
                    Consultas ao banco de dados utilizam parâmetros separados dos comandos SQL, contribuindo para a prevenção de vulnerabilidades relacionadas à injeção de SQL.
                </p>
                <p>
                    Além disso, a aplicação utiliza configurações de CORS e mecanismos de limitação de requisições para auxiliar na proteção dos serviços.
                </p>
                <p>
                    Apesar dessas medidas, não garantimos que a plataforma esteja completamente livre de vulnerabilidades, falhas técnicas, ataques ou incidentes de segurança.
                </p>
                <p>
                    Recomendamos que os usuários mantenham seus dispositivos atualizados, utilizem senhas fortes e evitem acessar suas contas em dispositivos públicos ou não confiáveis.
                </p>

                <h1>10. Disponibilidade e Manutenção</h1>
                <p>
                    O SafePing busca oferecer disponibilidade contínua, mas não garante que todos os recursos permanecerão acessíveis ininterruptamente.
                </p>
                <p>
                    Poderão ocorrer interrupções decorrentes de manutenção, atualização, falhas de infraestrutura, indisponibilidade de serviços externos, problemas de conectividade ou circunstâncias fora do controle da administração.
                </p>
                <p>
                    Algumas funcionalidades poderão ser modificadas, temporariamente desabilitadas ou removidas para manutenção, aprimoramento técnico ou razões relacionadas à segurança.
                </p>
                <p>
                    Sempre que possível, mudanças relevantes que afetem significativamente a utilização da plataforma poderão ser comunicadas aos usuários.
                </p>

                <h1>11. Serviços de Terceiros</h1>
                <p>
                    O SafePing utiliza integrações e serviços externos para disponibilizar determinadas funcionalidades, incluindo autenticação Google, Firebase Authentication e Google reCAPTCHA.
                </p>
                <p>
                    Esses serviços poderão processar informações técnicas ou pessoais necessárias para realizar autenticação, verificar identidades, confirmar endereços de e-mail e prevenir atividades automatizadas.
                </p>
                <p>
                    A utilização desses serviços está sujeita às condições, políticas de privacidade e práticas de tratamento de dados dos respectivos fornecedores.
                </p>
                <p>
                    O SafePing não controla integralmente as operações realizadas por serviços externos e não assume responsabilidade por indisponibilidades, alterações ou políticas estabelecidas exclusivamente por esses fornecedores, sem prejuízo das responsabilidades legais aplicáveis.
                </p>
                <p>
                    Recomendamos a leitura das políticas de privacidade e dos termos dos serviços utilizados, especialmente Google e Firebase, antes de utilizar as funcionalidades de autenticação correspondentes.
                </p>

                <h1>12. Propriedade Intelectual</h1>
                <p>
                    Os elementos próprios que compõem o SafePing, incluindo sua identidade visual, interface, código-fonte, estrutura, componentes, materiais gráficos e demais elementos desenvolvidos para a plataforma, são protegidos pelas disposições legais aplicáveis à propriedade intelectual.
                </p>
                <p>
                    A utilização da plataforma não concede ao usuário qualquer transferência de propriedade sobre o código, a marca, os elementos visuais ou outros materiais pertencentes ao SafePing ou a seus respectivos titulares.
                </p>
                <p>
                    É proibida a reprodução, distribuição, modificação ou exploração comercial não autorizada de elementos protegidos, respeitadas as licenças de software de terceiros e as permissões eventualmente concedidas.
                </p>
                <p>
                    O conteúdo criado e enviado pelos usuários permanece sujeito aos direitos de seus respectivos titulares. Ao utilizar o serviço, o usuário autoriza o processamento técnico desse conteúdo na medida necessária para armazenar, transmitir, exibir e disponibilizar as funcionalidades solicitadas.
                </p>

                <h1>13. Suspensão e Encerramento de Contas</h1>
                <p>
                    O SafePing poderá limitar, suspender ou encerrar o acesso de contas envolvidas em atividades que violem estes Termos, comprometam a segurança da plataforma ou infrinjam a legislação aplicável.
                </p>
                <p>
                    Dependendo da gravidade da situação, poderão ser adotadas medidas preventivas ou restrições de acesso para proteger outros usuários, preservar a integridade dos serviços ou atender a obrigações legais.
                </p>
                <p>
                    Sempre que apropriado e legalmente possível, o usuário poderá ser informado sobre as razões da medida adotada.
                </p>
                <p>
                    O encerramento de uma conta não elimina automaticamente todas as informações anteriormente armazenadas. A retenção e a eliminação dos dados seguirão as condições estabelecidas na Política de Privacidade e as obrigações legais aplicáveis.
                </p>

                <h1>14. Limitação de Responsabilidade</h1>
                <p>
                    O SafePing é disponibilizado para facilitar a comunicação entre usuários. Não garantimos que todas as mensagens, informações ou conteúdos compartilhados sejam verdadeiros, seguros, legítimos ou adequados.
                </p>
                <p>
                    Não nos responsabilizamos por condutas independentes praticadas por usuários, incluindo divulgação não autorizada de conteúdos recebidos, utilização indevida de informações compartilhadas ou prejuízos causados por interações realizadas fora do controle da plataforma, ressalvadas as responsabilidades previstas na legislação.
                </p>
                <p>
                    Não garantimos a ausência de falhas técnicas, interrupções, perdas decorrentes de incidentes ou vulnerabilidades de segurança.
                </p>
                <p>
                    Nenhuma disposição destes Termos deverá ser interpretada como exclusão ou limitação de direitos e responsabilidades que não possam ser afastados pela legislação aplicável.
                </p>

                <h1>15. Alterações nos Termos de Uso</h1>
                <p>
                    Estes Termos poderão ser atualizados para refletir mudanças nas funcionalidades, nas tecnologias, nas práticas de segurança ou nas exigências legais aplicáveis ao SafePing.
                </p>
                <p>
                    A versão atualizada será disponibilizada nesta página, acompanhada da respectiva data de atualização.
                </p>
                <p>
                    Quando as alterações forem relevantes, poderão ser adotadas medidas adicionais de comunicação aos usuários, respeitando os requisitos legais aplicáveis.
                </p>

                <h1>16. Política de Privacidade</h1>
                <p>
                    Esta Política de Privacidade descreve como o SafePing coleta, utiliza, armazena, protege e compartilha informações relacionadas aos usuários durante a utilização da plataforma.
                </p>
                <p>
                    O tratamento de dados pessoais será realizado para permitir o funcionamento dos serviços, manter a segurança das contas, disponibilizar funcionalidades de comunicação e cumprir as obrigações legais aplicáveis.
                </p>
                <p>
                    Esta Política busca proporcionar transparência sobre as operações de tratamento de dados pessoais e sobre os direitos dos titulares, observando a Lei Geral de Proteção de Dados Pessoais (LGPD), Lei nº 13.709/2018, quando aplicável.
                </p>

                <h1>17. Dados Pessoais Coletados</h1>
                <p>
                    Durante o cadastro e a utilização do SafePing, poderão ser coletadas informações de identificação, como nome, endereço de e-mail, identificadores de conta e imagem de perfil.
                </p>
                <p>
                    Também são processadas informações relacionadas à autenticação, incluindo hashes de senhas, tokens de sessão e informações necessárias para validar a identidade dos usuários.
                </p>
                <p>
                    Durante a utilização dos recursos de comunicação, poderão ser processadas informações como identificação do remetente, identificação do destinatário, conteúdo textual das mensagens, mídias compartilhadas, horários de envio e informações relacionadas ao histórico das conversas.
                </p>
                <p>
                    Algumas informações técnicas, como endereço IP disponibilizado pela conexão, poderão ser processadas temporariamente para finalidades de segurança e controle de requisições.
                </p>
                <p>
                    A utilização de serviços externos também poderá envolver o processamento de informações necessárias para autenticação, verificação de identidade e funcionamento de integrações.
                </p>

                <h1>18. Finalidades do Tratamento</h1>
                <p>
                    Os dados pessoais são utilizados para realizar o cadastro, identificar usuários, autenticar acessos, administrar contas e permitir a utilização dos recursos disponibilizados pelo SafePing.
                </p>
                <p>
                    Também poderão ser utilizados para disponibilizar pesquisas de perfis, imagens de usuários, conversas individuais, histórico de mensagens, notificações relacionadas às interações e recursos de gerenciamento de contatos.
                </p>
                <p>
                    Informações técnicas poderão ser utilizadas para detectar comportamentos incomuns, aplicar limitações de requisições, investigar falhas e proteger a infraestrutura da plataforma.
                </p>
                <p>
                    O tratamento poderá ocorrer ainda para cumprir obrigações legais, atender solicitações legítimas de autoridades competentes e exercer direitos em procedimentos administrativos ou judiciais.
                </p>

                <h1>19. Bases Legais do Tratamento</h1>
                <p>
                    O tratamento de dados pessoais poderá ocorrer com fundamento nas hipóteses legais previstas na LGPD, conforme a finalidade e a natureza de cada operação.
                </p>
                <p>
                    Entre as hipóteses que poderão ser aplicáveis estão a execução de contrato ou de procedimentos preliminares relacionados à utilização da plataforma, o cumprimento de obrigações legais ou regulatórias, o exercício regular de direitos, o legítimo interesse e o consentimento do titular quando necessário.
                </p>
                <p>
                    A base legal deverá ser avaliada de acordo com a finalidade específica do tratamento, respeitando os princípios da necessidade, adequação, transparência, segurança e responsabilização.
                </p>

                <h1>20. Armazenamento das Informações</h1>
                <p>
                    O SafePing utiliza PostgreSQL para armazenar informações necessárias ao funcionamento da plataforma, incluindo dados de usuários, identificadores de sessões e históricos de conversas.
                </p>
                <p>
                    As informações poderão permanecer armazenadas enquanto forem necessárias para disponibilizar os serviços, manter funcionalidades, garantir a segurança da infraestrutura ou cumprir obrigações legais.
                </p>
                <p>
                    O prazo de retenção poderá variar conforme a natureza dos dados, a finalidade do tratamento, as obrigações aplicáveis e a necessidade de preservação de registros.
                </p>
                <p>
                    Após o encerramento da finalidade que justificou o tratamento, os dados poderão ser eliminados, anonimizados ou conservados nas hipóteses permitidas pela legislação.
                </p>

                <h1>21. Proteção das Informações Pessoais</h1>
                <p>
                    Adotamos medidas técnicas e organizacionais destinadas a reduzir os riscos de acesso não autorizado, alteração indevida, divulgação, perda ou destruição de informações pessoais.
                </p>
                <p>
                    Entre os mecanismos utilizados estão autenticação por sessões, cookies com atributo HTTP-only, processamento de senhas utilizando Argon2 no cadastro convencional, consultas SQL parametrizadas e criptografia AES-GCM para o conteúdo textual das mensagens armazenadas.
                </p>
                <p>
                    A proteção de sessões também utiliza tokens de identificação associados aos registros dos usuários, permitindo verificar a autenticidade dos acessos realizados.
                </p>
                <p>
                    As integrações de autenticação e verificação, incluindo Google e reCAPTCHA, auxiliam na proteção contra atividades automatizadas e tentativas indevidas de acesso.
                </p>
                <p>
                    Apesar dos mecanismos adotados, reconhecemos que nenhum ambiente tecnológico é completamente imune a riscos. Caso ocorra um incidente de segurança que possa acarretar risco ou dano relevante aos titulares, serão adotadas as medidas cabíveis, incluindo as comunicações legalmente exigidas.
                </p>

                <h1>22. Compartilhamento de Dados</h1>
                <p>
                    As informações pessoais poderão ser compartilhadas com fornecedores e operadores de serviços necessários para disponibilizar as funcionalidades do SafePing, respeitando as finalidades legítimas do tratamento.
                </p>
                <p>
                    Isso poderá incluir provedores de autenticação, serviços de infraestrutura, hospedagem, armazenamento, segurança e fornecedores responsáveis por funcionalidades integradas à plataforma.
                </p>
                <p>
                    Os dados também poderão ser compartilhados quando necessário para cumprir obrigações legais, atender solicitações válidas de autoridades competentes ou proteger direitos legítimos do SafePing e de seus usuários.
                </p>
                <p>
                    Não autorizamos a utilização indiscriminada de informações pessoais para finalidades incompatíveis com aquelas descritas nesta Política.
                </p>

                <h1>23. Transferência Internacional de Dados</h1>
                <p>
                    Alguns serviços externos utilizados pelo SafePing poderão processar informações em servidores localizados fora do Brasil.
                </p>
                <p>
                    Quando houver transferência internacional de dados pessoais, o tratamento deverá observar as exigências da LGPD e os mecanismos de proteção aplicáveis, considerando as condições dos fornecedores envolvidos.
                </p>
                <p>
                    Recomendamos que os usuários também consultem as políticas de privacidade dos serviços externos utilizados durante a autenticação e a navegação.
                </p>

                <h1>24. Serviços Google e Firebase</h1>
                <p>
                    O SafePing disponibiliza integrações relacionadas aos serviços Google e Firebase, incluindo mecanismos de autenticação, confirmação de e-mail e verificação de usuários.
                </p>
                <p>
                    Ao utilizar essas funcionalidades, determinadas informações poderão ser transmitidas aos respectivos fornecedores para permitir a execução dos serviços solicitados.
                </p>
                <p>
                    O tratamento realizado diretamente por esses fornecedores está sujeito às políticas e condições estabelecidas por cada serviço.
                </p>
                <p>
                    Para obter informações adicionais, consulte as políticas oficiais do Google e do Firebase.
                </p>

                <h1>25. Direitos dos Titulares de Dados</h1>
                <p>
                    Nos termos da legislação aplicável, especialmente da LGPD, os titulares poderão exercer os direitos relacionados aos seus dados pessoais mediante solicitação ao responsável pelo tratamento.
                </p>
                <p>
                    Entre esses direitos estão a confirmação da existência de tratamento, o acesso aos dados pessoais, a correção de informações incompletas ou desatualizadas, a anonimização, o bloqueio ou a eliminação de dados desnecessários ou tratados em desconformidade com a legislação.
                </p>
                <p>
                    O titular também poderá solicitar informações sobre o compartilhamento de seus dados, a portabilidade quando aplicável, a eliminação de dados tratados com consentimento nas hipóteses legais e a revogação do consentimento quando essa for a base legal utilizada.
                </p>
                <p>
                    As solicitações serão analisadas conforme a legislação aplicável, podendo ser necessárias informações adicionais para confirmar a identidade do solicitante e impedir o acesso indevido a dados pessoais.
                </p>
                <p>
                    O exercício dos direitos poderá estar sujeito às limitações e hipóteses de conservação previstas na legislação.
                </p>

                <h1>26. Exclusão de Dados e Encerramento da Conta</h1>
                <p>
                    O usuário poderá solicitar informações sobre seus dados pessoais e requerer sua exclusão quando permitido pela legislação aplicável.
                </p>
                <p>
                    As solicitações deverão ser encaminhadas ao canal de contato indicado nesta Política, contendo informações suficientes para identificar a conta e permitir a análise do pedido.
                </p>
                <p>
                    Determinados registros poderão precisar ser mantidos para cumprimento de obrigações legais, exercício regular de direitos, prevenção de fraudes, segurança ou outras hipóteses legalmente autorizadas.
                </p>
                <p>
                    A exclusão de uma conta não garante a remoção de informações que tenham sido copiadas, compartilhadas ou armazenadas independentemente por outros usuários ou serviços externos.
                </p>
                <p>
                    Quando aplicável, os dados cuja finalidade de tratamento tenha sido encerrada serão eliminados ou anonimizados, observadas as hipóteses legais de conservação.
                </p>

                <h1>27. Dados de Crianças e Adolescentes</h1>
                <p>
                    O tratamento de dados pessoais de crianças e adolescentes deverá observar as disposições específicas da legislação brasileira, especialmente os requisitos de proteção integral e o princípio do melhor interesse.
                </p>
                <p>
                    Quando aplicável, deverão ser observadas as exigências legais relacionadas à participação dos responsáveis legais, à transparência e às condições necessárias para a utilização da plataforma.
                </p>
                <p>
                    Caso seja identificado tratamento irregular de dados pessoais de crianças ou adolescentes, poderão ser adotadas medidas para interromper o tratamento e proteger os titulares envolvidos, conforme a legislação.
                </p>

                <h1>28. Política de Cookies</h1>
                <p>
                    O SafePing utiliza cookies e tecnologias de armazenamento local para permitir o funcionamento da plataforma, preservar sessões autenticadas e armazenar determinadas preferências de navegação.
                </p>
                <p>
                    Cookies são pequenos arquivos armazenados pelo navegador que permitem reconhecer determinadas informações entre diferentes solicitações e visitas.
                </p>
                <p>
                    Essas tecnologias podem ser utilizadas para manter a autenticação, proteger sessões, melhorar a experiência de navegação e permitir funcionalidades específicas.
                </p>

                <h1>29. Cookie de Autenticação</h1>
                <p>
                    O SafePing utiliza um cookie de autenticação denominado user_session_token. Esse cookie contém um identificador de sessão utilizado pelo backend para reconhecer usuários autenticados e validar o acesso às funcionalidades protegidas.
                </p>
                <p>
                    O cookie é configurado com o atributo HTTP-only, que impede sua leitura direta por JavaScript executado no navegador, reduzindo a exposição do identificador de sessão a determinadas vulnerabilidades.
                </p>
                <p>
                    Quando a conexão utiliza HTTPS, o atributo Secure é habilitado, permitindo que o cookie seja transmitido exclusivamente por conexões seguras. A configuração SameSite também é ajustada de acordo com as condições de conexão.
                </p>
                <p>
                    O cookie utiliza o caminho raiz da aplicação, permitindo que seja enviado nas solicitações correspondentes aos recursos do SafePing.
                </p>

                <h1>30. Duração dos Cookies</h1>
                <p>
                    Na configuração padrão de autenticação do SafePing, o cookie de sessão possui duração configurada de até sete dias.
                </p>
                <p>
                    No fluxo específico de autenticação Google, a duração configurada do cookie poderá ser de até quatorze dias.
                </p>
                <p>
                    Esses períodos representam a validade configurada no navegador. A utilização efetiva de uma sessão também depende da validação do token pelo backend e das condições de funcionamento da conta.
                </p>
                <p>
                    Ao remover o cookie, encerrar a sessão ou perder sua validade, poderá ser necessário realizar uma nova autenticação para continuar utilizando as funcionalidades protegidas.
                </p>

                <h1>31. Armazenamento Local do Navegador</h1>
                <p>
                    Além de cookies, o SafePing utiliza o recurso localStorage do navegador para armazenar preferências de aparência, incluindo a escolha entre os temas claro e escuro.
                </p>
                <p>
                    Essas informações são armazenadas no próprio dispositivo e podem permanecer disponíveis entre diferentes acessos, até que sejam modificadas ou removidas pelo usuário.
                </p>
                <p>
                    O armazenamento local de preferências não representa, por si só, um cookie e possui mecanismos próprios de gerenciamento pelo navegador.
                </p>

                <h1>32. Tecnologias de Terceiros e Cookies Externos</h1>
                <p>
                    Integrações como Google reCAPTCHA, Google Authentication e Firebase poderão utilizar cookies, identificadores ou outras tecnologias de armazenamento necessárias às respectivas funcionalidades.
                </p>
                <p>
                    Essas tecnologias poderão ser utilizadas para verificar a autenticidade de acessos, prevenir atividades automatizadas e manter o funcionamento dos serviços externos.
                </p>
                <p>
                    A utilização dessas tecnologias está sujeita às políticas de privacidade e cookies dos respectivos fornecedores.
                </p>
                <p>
                    O SafePing não declara que controla todos os mecanismos de armazenamento utilizados por serviços externos integrados à plataforma.
                </p>

                <h1>33. Gerenciamento de Cookies</h1>
                <p>
                    O usuário poderá visualizar, remover ou bloquear cookies por meio das configurações disponibilizadas pelo navegador utilizado para acessar o SafePing.
                </p>
                <p>
                    A remoção ou o bloqueio de cookies necessários poderá prejudicar determinadas funcionalidades, especialmente a autenticação e a manutenção de sessões.
                </p>
                <p>
                    O bloqueio de tecnologias utilizadas por serviços externos também poderá impedir o funcionamento de recursos de autenticação ou verificação.
                </p>
                <p>
                    Quando forem utilizados cookies não essenciais que dependam de consentimento, seu tratamento deverá respeitar as exigências legais aplicáveis, incluindo a possibilidade de recusa e revogação do consentimento.
                </p>

                <h1>34. Segurança e Prevenção de Abusos</h1>
                <p>
                    O SafePing poderá processar informações técnicas relacionadas às solicitações realizadas pelos usuários para identificar padrões incomuns, prevenir abusos e proteger a infraestrutura.
                </p>
                <p>
                    A plataforma utiliza mecanismos de limitação de requisições, verificação reCAPTCHA e validação de sessões para auxiliar na prevenção de acessos indevidos e atividades automatizadas.
                </p>
                <p>
                    Atividades que representem riscos à segurança poderão resultar em restrições temporárias ou permanentes de acesso, observadas as condições destes Termos e a legislação aplicável.
                </p>

                <h1>35. Denúncias e Solicitações</h1>
                <p>
                    Caso encontre conteúdos, atividades ou comportamentos que violem estes Termos, comprometam a segurança de outros usuários ou infrinjam direitos, você poderá entrar em contato com a administração do SafePing.
                </p>
                <p>
                    As informações encaminhadas poderão ser utilizadas para analisar a situação, investigar possíveis violações e adotar as medidas cabíveis.
                </p>
                <p>
                    Recomendamos que as solicitações contenham uma descrição clara do ocorrido e informações suficientes para permitir a identificação da situação.
                </p>

                <h1>36. Alterações na Política de Privacidade e Cookies</h1>
                <p>
                    As políticas de privacidade e cookies poderão ser modificadas sempre que houver alterações relevantes nas funcionalidades, nas tecnologias utilizadas, nas práticas de tratamento de dados ou nas exigências legais.
                </p>
                <p>
                    A versão mais recente permanecerá disponível nesta página, permitindo que os usuários consultem as condições atualmente aplicáveis.
                </p>
                <p>
                    Quando uma alteração exigir nova manifestação de consentimento ou outra providência específica, serão adotadas as medidas necessárias para respeitar os direitos dos titulares.
                </p>

                <h1>37. Legislação Aplicável</h1>
                <p>
                    Estes Termos e Políticas deverão ser interpretados em conformidade com a legislação aplicável, incluindo a legislação brasileira de proteção de dados pessoais, as disposições de proteção ao consumidor quando aplicáveis e as demais normas relacionadas à utilização de serviços digitais.
                </p>
                <p>
                    Questões relacionadas à privacidade, ao tratamento de informações pessoais e aos direitos dos titulares deverão observar especialmente a Lei Geral de Proteção de Dados Pessoais, Lei nº 13.709/2018.
                </p>
                <p>
                    Nenhuma disposição deste documento deverá ser interpretada como renúncia a direitos assegurados por normas legais obrigatórias.
                </p>

                <h1>38. Contato e Privacidade</h1>
                <p>
                    Para solicitar informações sobre o tratamento de dados pessoais, exercer direitos previstos na LGPD, comunicar incidentes de segurança ou esclarecer dúvidas relacionadas a estes Termos e Políticas, entre em contato pelo canal oficial indicado pelo responsável pelo SafePing.
                </p>
                <p>
                    Responsável pelo tratamento dos dados pessoais: João Pedro Oliveria de Araujo.
                </p>
                <p>
                    E-mail para contato e solicitações relacionadas à privacidade: joaopedrooliveiradearaujo416@gmail.com.
                </p>
                <p>
                    As solicitações serão analisadas de acordo com sua natureza, com a legislação aplicável e com os procedimentos necessários para proteger a identidade e as informações dos usuários.
                </p>

                <h1>39. Disposições Finais</h1>
                <p>
                    Estes Termos e Políticas representam as condições gerais de utilização do SafePing e devem ser interpretados em conjunto com as funcionalidades efetivamente disponibilizadas pela plataforma.
                </p>
                <p>
                    A utilização do SafePing implica o compromisso de respeitar as regras de convivência, proteger as informações de acesso, utilizar os recursos de maneira legítima e respeitar a privacidade dos demais usuários.
                </p>
                <p>
                    Nosso compromisso é desenvolver e manter uma plataforma de comunicação que priorize a segurança, a transparência, a privacidade e uma experiência de utilização responsável.
                </p>
                <p>
                    Agradecemos por utilizar o SafePing.
                </p>

                <h1>Informações do Documento</h1>
                <p>
                    Documento: Termos de Uso, Política de Privacidade, Política de Cookies e Segurança do SafePing.
                </p>

                <p>
                    Plataforma: SafePing.
                </p>
                <p>
                    Repositório oficial: github.com/joaopedro236/safeping.
                </p>

            </section>
        </>
    )
}