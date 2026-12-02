document.addEventListener("DOMContentLoaded", () => {
  const darkModeMql =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
  if (darkModeMql && darkModeMql.matches) {
    document.body.classList.add("dark");
    document.getElementById("sun-icon").classList.toggle("hide");
    document.getElementById("moon-icon").classList.toggle("hide");
  }
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.getElementById("sun-icon").classList.toggle("hide");
    document.getElementById("moon-icon").classList.toggle("hide");
  });
});
const PROVAS = [
  {
    id: "final",
    titulo: "Prova Final",
    q: [
      {
        e: [
          "Um colega afirma que “o sistema operacional é só a tela do Windows que o usuário vê”. Qual afirmação corrige melhor essa ideia?",
        ],
        o: [
          "O sistema operacional é o conjunto de aplicativos instalados, como navegador, editor de texto e planilhas.",
          "O sistema operacional é o firmware gravado na placa-mãe que testa o hardware ao ligar o computador.",
          "O sistema operacional gerencia processador, memória, arquivos e dispositivos; a interface é apenas uma das formas de interação com ele.",
          "O sistema operacional é um driver principal que permite ao hardware se comunicar com a internet.",
          "O sistema operacional corresponde apenas ao kernel e não inclui gerenciamento de usuários nem serviços.",
        ],
        r: "C",
        c: "O SO gerencia recursos e oferece serviços. Aplicativos rodam sobre ele (A); BIOS/UEFI é firmware (B); driver é um componente (D); o SO vai além do kernel (E).",
      },
      {
        e: [
          "Um computador está lento. No Gerenciador de Tarefas, o técnico vê que um programa em execução ocupa 90% da memória RAM. Tecnicamente, esse programa em execução é chamado de:",
        ],
        o: ["Driver", "Kernel", "Partição", "Processo", "Sistema de arquivos"],
        r: "D",
        c: "Processo = programa em execução. Driver faz a ponte com dispositivos; kernel é o núcleo do SO; partição e sistema de arquivos são conceitos de armazenamento.",
      },
      {
        e: [
          "Antes de alterar permissões na máquina virtual, a equipe criou um instantâneo (snapshot) no VirtualBox. Sobre esse recurso, é correto afirmar que ele:",
        ],
        o: [
          "permite retornar a VM a um estado anterior, mas não substitui uma rotina de backup.",
          "substitui o backup, pois guarda uma cópia independente da VM em outro computador.",
          "só pode ser criado com a VM conectada em modo bridge à rede do laboratório.",
          "impede que novos arquivos sejam criados na VM até que seja excluído.",
          "funciona como antivírus, bloqueando alterações maliciosas no disco virtual.",
        ],
        r: "A",
        c: "O snapshot depende do mesmo disco/host e serve para voltar a um ponto; backup é cópia separada, preferencialmente em outro local.",
      },
      {
        e: [
          "Na empresa Nexus, Pedro trabalha no Comercial e precisa gravar arquivos somente na pasta Comercial. Qual configuração segue o princípio do menor privilégio?",
        ],
        o: [
          "Adicionar Pedro ao grupo Administradores para evitar novos chamados de acesso.",
          "Conceder “Controle total” ao grupo Usuários na pasta raiz NexusLab.",
          "Criar uma única conta “comercial” e compartilhar a senha com toda a equipe.",
          "Conceder “Modificar” a Pedro em todas as pastas e aplicar “Negar” apenas no Financeiro.",
          "Incluir Pedro no grupo NX_COM e conceder “Modificar” a esse grupo apenas na pasta Comercial.",
        ],
        r: "E",
        c: "Menor privilégio: só o acesso necessário, preferencialmente via grupo. As demais opções concedem acesso excessivo ou eliminam a rastreabilidade (conta compartilhada).",
      },
      {
        e: [
          "Ao desabilitar a herança de uma pasta NTFS, o administrador escolheu “Converter permissões herdadas em permissões explícitas”. O que acontece?",
        ],
        o: [
          "Todas as permissões são apagadas e somente o proprietário continua com acesso.",
          "As permissões que vinham da pasta superior são copiadas para a própria pasta e passam a poder ser editadas nela.",
          "A pasta passa a herdar as permissões do compartilhamento de rede em vez das NTFS.",
          "As permissões passam a valer apenas para usuários de um domínio Active Directory.",
          "A pasta fica oculta para qualquer usuário que não seja administrador.",
        ],
        r: "B",
        c: "Converter mantém as entradas, agora explícitas e editáveis. A opção que remove tudo é “Remover todas as permissões herdadas”.",
      },
      {
        e: [
          "Em um domínio Active Directory, qual é a principal finalidade de uma Unidade Organizacional (OU)?",
        ],
        o: [
          "Organizar usuários, grupos e computadores para delegar administração e vincular diretivas de grupo (GPO).",
          "Conceder permissões de acesso a pastas, da mesma forma que um grupo de segurança.",
          "Distribuir automaticamente endereços IP às estações da rede.",
          "Substituir o controlador de domínio quando ele fica indisponível.",
          "Traduzir nomes de computadores em endereços IP.",
        ],
        r: "A",
        c: "OU organiza objetos e recebe GPOs. Permissões em pastas são dadas a grupos (B); IP é DHCP (C); nomes → IP é DNS (E).",
      },
      {
        e: [
          "Uma estação configurada para obter IP automaticamente apresentou, no ipconfig, o endereço 169.254.20.7. A causa mais provável é:",
        ],
        o: [
          "o servidor DNS não conseguiu resolver o nome do controlador de domínio.",
          "a placa de rede da VM está em modo bridge e recebeu um IP público.",
          "o gateway padrão está correto, mas o firewall bloqueou o ping.",
          "a estação foi inserida no domínio e recebeu um IP reservado pelo AD.",
          "a estação não recebeu resposta de um servidor DHCP e atribuiu a si mesma um endereço automático (APIPA).",
        ],
        r: "E",
        c: "169.254.x.x é APIPA: sem resposta de DHCP. DNS e gateway não definem o IP da estação.",
      },
      {
        e: [
          "O Hospital Vida Nova guarda prontuários em um servidor. Qual estratégia de backup oferece maior proteção contra falha de disco, exclusão acidental e ransomware?",
        ],
        o: [
          "Copiar diariamente os arquivos para outra pasta do mesmo disco do servidor.",
          "Usar apenas RAID 1, já que o espelhamento de discos funciona como backup.",
          "Criar um snapshot semanal da VM e manter somente a versão mais recente.",
          "Manter três cópias dos dados, em dois tipos de mídia diferentes, com uma delas fora do local, testando a restauração periodicamente.",
          "Fazer backup diário em HD externo conectado o tempo todo, sem necessidade de testar a recuperação.",
        ],
        r: "D",
        c: "Regra 3-2-1 + teste de restauração. Mesmo disco, RAID e snapshot não protegem contra exclusão/ransomware; HD sempre conectado pode ser criptografado junto.",
      },
      {
        e: [
          "O Ubuntu Server está em uma VM com rede NAT no VirtualBox. Foi criada a regra de redirecionamento: porta do hospedeiro 2222 → porta do convidado 22, IP do hospedeiro 127.0.0.1. Qual comando, no PowerShell do Windows, acessa o servidor?",
        ],
        o: [
          "ssh -p 22 aluno@10.0.2.15",
          "ssh -p 2222 aluno@127.0.0.1",
          "ssh -p 22 aluno@127.0.0.1",
          "ping -p 2222 127.0.0.1",
          "ssh -p 2222 aluno@10.0.2.15",
        ],
        r: "B",
        c: "Com redirecionamento, conecta-se ao próprio host (127.0.0.1) na porta 2222, que o VirtualBox encaminha para a 22 da VM. O IP 10.0.2.15 não é alcançável do host no NAT padrão.",
      },
      {
        e: [
          "Qual comando, executado no terminal do Ubuntu Server, exibe as interfaces de rede e os endereços IP atribuídos a elas?",
        ],
        o: [
          "ipconfig /all",
          "whoami",
          "ip a",
          "systemctl status ssh",
          "sudo apt update",
        ],
        r: "C",
        c: "ip a (ou hostname -I) mostra os IPs no Linux. ipconfig é do Windows; whoami mostra o usuário; systemctl mostra o serviço; apt update atualiza a lista de pacotes.",
      },
    ],
  },
  {
    id: "segunda",
    titulo: "Prova de Segunda Chamada",
    q: [
      {
        e: [
          "Qual componente é o núcleo do sistema operacional, responsável por gerenciar os recursos e intermediar o acesso dos programas ao hardware?",
        ],
        o: [
          "Driver",
          "Kernel",
          "Shell",
          "BIOS/UEFI",
          "Interface gráfica (GUI)",
        ],
        r: "B",
        c: "Kernel é o núcleo. Driver controla um dispositivo específico; shell é interface de comandos; BIOS/UEFI é firmware de inicialização; GUI é interface.",
      },
      {
        e: [
          "O servidor SSH e o spooler de impressão costumam iniciar com o sistema e funcionar em segundo plano, sem janela para o usuário. No sistema operacional, eles são classificados como:",
        ],
        o: [
          "Drivers",
          "Firmwares",
          "Partições",
          "Sistemas de arquivos",
          "Serviços",
        ],
        r: "E",
        c: "Serviço = componente que executa tarefas em segundo plano. Driver controla hardware; firmware fica no dispositivo; partição e sistema de arquivos são de armazenamento.",
      },
      {
        e: [
          "Uma VM Ubuntu em NAT padrão recebeu o IP 10.0.2.15. Por que o Windows anfitrião não consegue abrir uma sessão SSH diretamente nesse endereço?",
        ],
        o: [
          "Porque 10.0.2.15 é um endereço público e exige liberação do provedor de internet.",
          "Porque o SSH só funciona quando os dois computadores usam IPv6.",
          "Porque, no NAT padrão, a VM fica atrás da tradução de endereços do VirtualBox e precisa de redirecionamento de portas para receber conexões iniciadas pelo host.",
          "Porque o modo NAT impede que a VM acesse a internet, bloqueando qualquer conexão.",
          "Porque o serviço SSH só aceita conexões quando a VM está em modo de suspensão.",
        ],
        r: "C",
        c: "10.0.2.15 é privado e só existe dentro do NAT da VM. NAT dá internet à VM (D errada), mas conexões de entrada exigem port forwarding.",
      },
      {
        e: [
          "Lucas foi desligado da empresa. Qual procedimento é o mais adequado para a conta dele, preservando a rastreabilidade e os arquivos?",
        ],
        o: [
          "Desabilitar a conta, sem excluí-la nem apagar seus arquivos.",
          "Excluir imediatamente a conta e todos os arquivos criados por ele.",
          "Trocar a senha da conta e repassá-la ao colega que assumirá as tarefas.",
          "Manter a conta ativa até o fim do mês para concluir os acessos pendentes.",
          "Remover a conta do grupo Usuários, mas mantê-la habilitada.",
        ],
        r: "A",
        c: "Desabilitar bloqueia o logon e preserva histórico e arquivos. Repassar senha destrói a rastreabilidade; manter ativa é risco.",
      },
      {
        e: [
          "A auditoria precisa ler documentos dos departamentos sem conseguir alterá-los. Qual permissão NTFS deve ser concedida ao grupo NX_AUD nas pastas?",
        ],
        o: [
          "Modificar",
          "Controle total",
          "Gravar",
          "Leitura e execução",
          "Negar leitura",
        ],
        r: "D",
        c: "Leitura e execução permite abrir e listar sem gravar. Modificar/Controle total/Gravar permitem alterar; Negar leitura impede o trabalho.",
      },
      {
        e: [
          "A diretoria quer impedir que os funcionários do Comercial acessem o Painel de Controle em qualquer computador do domínio. A solução centralizada é:",
        ],
        o: [
          "alterar as permissões NTFS da pasta do Painel de Controle em cada computador.",
          "criar um grupo local “Comercial” em cada estação e retirar seus direitos.",
          "criar uma GPO com essa restrição e vinculá-la à OU Comercial.",
          "configurar no DHCP uma opção que bloqueie o Painel de Controle.",
          "aplicar uma cota de disco rígida à pasta Comercial no servidor.",
        ],
        r: "C",
        c: "GPO vinculada à OU aplica a configuração de forma centralizada. As demais são manuais, por máquina, ou não têm relação com o problema.",
      },
      {
        e: [
          "Os usuários conseguem acessar o servidor digitando \\\\192.168.10.10, mas não conseguem acessá-lo por \\\\SRV-NEXUS. O serviço mais provavelmente com problema é o:",
        ],
        o: [
          "DNS",
          "DHCP",
          "Gateway padrão",
          "VPN",
          "Gerenciador de cotas (FSRM)",
        ],
        r: "A",
        c: "Pelo IP funciona, pelo nome não: falha de resolução de nomes (DNS). Se fosse DHCP ou gateway, o acesso por IP também seria afetado.",
      },
      {
        e: [
          "No File Server Resource Manager, o administrador configurou uma cota de 500 MB na pasta Financeiro e quer que a gravação seja bloqueada ao atingir o limite. Qual tipo de cota deve usar?",
        ],
        o: [
          "Cota flexível",
          "Cota de compartilhamento",
          "Cota de herança",
          "Cota de usuário local",
          "Cota rígida",
        ],
        r: "E",
        c: "Cota rígida impede ultrapassar o limite; cota flexível apenas monitora e avisa. As demais não são tipos de cota do FSRM.",
      },
      {
        e: [
          "Qual é a principal vantagem do SSH em relação ao Telnet para administrar um servidor remotamente?",
        ],
        o: [
          "O SSH dispensa usuário e senha para acessar o servidor.",
          "O SSH funciona sem rede, usando apenas o cabo USB.",
          "O SSH usa a porta 80, a mesma dos sites, e por isso nunca é bloqueado.",
          "O SSH criptografa a comunicação, incluindo usuário e senha.",
          "O SSH é mais rápido porque não verifica a identidade do servidor.",
        ],
        r: "D",
        c: "SSH = canal criptografado (porta 22 por padrão). Telnet trafega em texto puro. SSH autentica usuário e servidor.",
      },
      {
        e: [
          "O técnico quer verificar, a partir da estação cliente, se ela consegue se comunicar com o servidor de IP 192.168.10.10. Qual comando ele deve executar?",
        ],
        o: [
          "ipconfig 192.168.10.10",
          "ping 192.168.10.10",
          "gpupdate /force",
          "whoami",
          "net user 192.168.10.10",
        ],
        r: "B",
        c: "ping testa a conectividade. ipconfig mostra a configuração local; gpupdate aplica GPO; whoami mostra o usuário; net user gerencia contas.",
      },
    ],
  },
  {
    id: "recuperacao",
    titulo: "Prova de Recuperação",
    q: [
      {
        e: [
          "Sobre as funções de um sistema operacional, analise:",
          "I. Gerencia o uso do processador e da memória RAM pelos programas.",
          "II. Organiza o armazenamento de dados por meio de um sistema de arquivos.",
          "III. Controla contas de usuários e permissões de acesso.",
          "Assinale a alternativa correta:",
        ],
        o: [
          "I apenas",
          "I e II apenas",
          "II e III apenas",
          "I e III apenas",
          "I, II e III",
        ],
        r: "E",
        c: "As três afirmações descrevem funções do SO.",
      },
      {
        e: [
          "Sobre sistemas operacionais proprietários e de código aberto, é correto afirmar:",
        ],
        o: [
          "O Linux é de código aberto e possui diversas distribuições, como Ubuntu, Debian e Fedora.",
          "O Android é um sistema da Apple, sem relação com o kernel Linux.",
          "O Windows Server é uma distribuição Linux voltada para servidores.",
          "O macOS é de código aberto e distribuído gratuitamente pela Microsoft.",
          "O Ubuntu é proprietário e só pode ser instalado com licença paga.",
        ],
        r: "A",
        c: "Linux é aberto e tem distribuições. Android usa kernel Linux (Google); Windows Server é da Microsoft; macOS é da Apple; Ubuntu é gratuito.",
      },
      {
        e: [
          "O processo em que o firmware (BIOS/UEFI) verifica o hardware e carrega o sistema operacional na memória é chamado de:",
        ],
        o: ["Logon", "Backup", "Swap", "Boot (inicialização)", "Snapshot"],
        r: "D",
        c: "Boot é a inicialização. Logon é a autenticação do usuário, que ocorre depois.",
      },
      {
        e: [
          "Qual a principal vantagem de conceder permissões a um grupo de departamento em vez de configurar usuário por usuário?",
        ],
        o: [
          "O grupo dispensa o uso de senhas pelos funcionários do departamento.",
          "Quando um funcionário muda de setor, basta trocá-lo de grupo, sem refazer as permissões em cada pasta.",
          "Os membros do grupo passam automaticamente a ter privilégios de administrador.",
          "As permissões de grupo não podem ser alteradas depois de criadas, evitando erros.",
          "O grupo cria automaticamente as pastas e os arquivos de cada departamento.",
        ],
        r: "B",
        c: "Grupos centralizam a gestão de acessos. Não dão privilégio de admin, nem dispensam senha.",
      },
      {
        e: [
          "Sobre permissões NTFS, analise:",
          "I. A permissão “Modificar” permite ler, gravar e excluir arquivos.",
          "II. Usar “Negar” é sempre a melhor forma de corrigir permissões concedidas por engano.",
          "III. Após alterar os grupos de um usuário, ele deve sair e entrar novamente para a mudança valer.",
          "Assinale a alternativa correta:",
        ],
        o: [
          "I apenas",
          "II apenas",
          "I e III apenas",
          "I e II apenas",
          "I, II e III",
        ],
        r: "C",
        c: "II é falsa: o correto é remover a permissão indevida; “Negar” deve ser exceção, pois se sobrepõe e gera conflitos.",
      },
      {
        e: [
          "Em uma rede com 50 computadores, qual é a função do serviço DHCP?",
        ],
        o: [
          "Traduzir nomes de computadores e sites em endereços IP.",
          "Autenticar usuários e aplicar diretivas de grupo.",
          "Criar um túnel criptografado para acesso remoto à rede.",
          "Limitar o espaço em disco usado por cada departamento.",
          "Distribuir automaticamente IP, máscara, gateway e servidor DNS às estações.",
        ],
        r: "E",
        c: "DHCP configura a rede das estações. Nomes → DNS; autenticação/GPO → AD; túnel → VPN; espaço → cotas.",
      },
      {
        e: [
          "Sobre serviços de rede, marque V para verdadeiro e F para falso:",
          "( ) O DNS traduz nomes de domínio em endereços IP.",
          "( ) O gateway padrão encaminha o tráfego para outras redes.",
          "( ) O DHCP é o serviço responsável por resolver nomes de domínio.",
          "A sequência correta é:",
        ],
        o: ["V – V – V", "V – V – F", "V – F – F", "F – V – F", "F – F – V"],
        r: "B",
        c: "A terceira é falsa: resolver nomes é função do DNS.",
      },
      {
        e: [
          "Após restaurar o arquivo contrato.txt pelo Windows Server Backup, como a equipe deve comprovar que a recuperação funcionou?",
        ],
        o: [
          "Comparar conteúdo e tamanho com o registro feito antes da exclusão e testar o acesso com a conta do usuário.",
          "Considerar recuperado assim que o assistente de recuperação for concluído sem erro.",
          "Verificar apenas se o arquivo aparece na Lixeira do servidor.",
          "Abrir o arquivo como administrador; o teste com o usuário é desnecessário.",
          "Criar um novo snapshot da VM, que confirma a integridade do arquivo.",
        ],
        r: "A",
        c: "Recuperação só está concluída quando comprovada: conteúdo, tamanho e acesso do usuário certo.",
      },
      {
        e: ["Qual comando instala o servidor SSH no Ubuntu Server?"],
        o: [
          "sudo apt install openssh-client",
          "sudo systemctl install ssh",
          "ssh -p 22 install server",
          "sudo apt install openssh-server",
          "sudo apt remove openssh-server",
        ],
        r: "D",
        c: "openssh-server é o pacote do servidor; openssh-client só conecta a outros servidores; systemctl gerencia serviços, não instala.",
      },
      {
        e: [
          "A empresa vai liberar o trabalho remoto. Como uma VPN contribui para isso?",
        ],
        o: [
          "Substitui o firewall, tornando dispensável qualquer outra proteção.",
          "Distribui endereços IP aos computadores da rede local da empresa.",
          "Cria um túnel criptografado que permite ao funcionário acessar a rede interna como se estivesse na empresa.",
          "Aumenta a velocidade da internet do funcionário em casa.",
          "Torna os servidores internos acessíveis publicamente, sem autenticação.",
        ],
        r: "C",
        c: "VPN = túnel criptografado com autenticação. Não substitui firewall, não é DHCP, nem acelera internet.",
      },
    ],
  },
];
const L = "ABCDE";
let prova = null,
  i = 0,
  resp = [],
  avisado = false;
const $ = (id) => document.getElementById(id);
const nome = $("nome"),
  comecar = $("começar");
PROVAS.forEach((p, k) => {
  const b = document.createElement("button");
  b.innerHTML =
    "<b>" +
    p.titulo +
    "</b><br><small style='color:var(--muted)'>10 questões</small>";
  b.onclick = () => {
    prova = p;
    document
      .querySelectorAll(".provas button")
      .forEach((x) => x.classList.remove("sel"));
    b.classList.add("sel");
    check();
  };
  $("lista").appendChild(b);
});
function check() {
  comecar.disabled = !(prova && nome.value.trim().length > 2);
}
nome.oninput = check;
function esc(s) {
  return s.replace(
    /[&<>]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c],
  );
}
comecar.onclick = () => {
  resp = new Array(prova.q.length).fill(null);
  i = 0;
  avisado = false;
  $("aviso").textContent = "";
  $("inicio").classList.add("hide");
  $("quiz").classList.remove("hide");
  render();
};
function render() {
  const q = prova.q[i];
  $("qtitulo").textContent = prova.titulo;
  $("qcont").textContent = "Questão " + (i + 1) + " de " + prova.q.length;
  $("prog").style.width =
    (resp.filter((x) => x !== null).length / prova.q.length) * 100 + "%";
  $("qtexto").innerHTML = q.e
    .map((t, k) => "<p>" + (k === 0 ? i + 1 + ". " : "") + esc(t) + "</p>")
    .join("");
  const o = $("qops");
  o.innerHTML = "";
  q.o.forEach((t, k) => {
    const b = document.createElement("button");
    b.className = "op" + (resp[i] === L[k] ? " on" : "");
    b.innerHTML = "<b>" + L[k] + "</b><span>" + esc(t) + "</span>";
    b.onclick = () => {
      resp[i] = L[k];
      render();
    };
    o.appendChild(b);
  });
  $("ant").disabled = i === 0;
  const ult = i === prova.q.length - 1;
  $("prox").textContent = ult ? "Enviar respostas" : "Próxima →";
  const m = $("mapa");
  m.innerHTML = "";
  resp.forEach((r, k) => {
    const s = document.createElement("span");
    s.textContent = k + 1;
    s.className = (r ? "r " : "") + (k === i ? "cur" : "");
    s.onclick = () => {
      i = k;
      render();
    };
    m.appendChild(s);
  });
}
$("ant").onclick = () => {
  if (i > 0) {
    i--;
    render();
  }
};
$("prox").onclick = () => {
  if (i < prova.q.length - 1) {
    i++;
    render();
    return;
  }
  const falt = resp.map((r, k) => (r ? null : k + 1)).filter(Boolean);
  if (falt.length && !avisado) {
    avisado = true;
    $("aviso").textContent =
      "Questões sem resposta: " +
      falt.join(", ") +
      ". Clique em Enviar novamente para entregar assim mesmo.";
    return;
  }
  fim();
};
function fim() {
  $("quiz").classList.add("hide");
  $("fim").classList.remove("hide");
  const ac = prova.q.reduce((s, q, k) => s + (resp[k] === q.r ? 1 : 0), 0);
  $("rnome").textContent = nome.value.trim() + " • " + prova.titulo;
  $("rdata").textContent = new Date().toLocaleString("pt-BR");
  $("rnota").textContent = ac + "/" + prova.q.length;
  $("rmsg").textContent =
    ac >= 8
      ? "Excelente domínio do conteúdo."
      : ac >= 6
        ? "Bom resultado. Revise as questões marcadas em vermelho."
        : "Revise o conteúdo das questões erradas e refaça o quiz.";
  $("revisao").innerHTML = prova.q
    .map((q, k) => {
      const ok = resp[k] === q.r;
      return (
        "<div class='card q'><span class='tag " +
        (ok ? "ok'>Acertou" : "err'>" + (resp[k] ? "Errou" : "Sem resposta")) +
        "</span>" +
        q.e
          .map(
            (t, j) =>
              "<p style='margin-top:" +
              (j ? 0 : 10) +
              "px'>" +
              (j === 0 ? k + 1 + ". " : "") +
              esc(t) +
              "</p>",
          )
          .join("") +
        "<div class='ops'>" +
        q.o
          .map(
            (t, j) =>
              "<div class='op" +
              (L[j] === q.r ? " certa" : L[j] === resp[k] ? " errada" : "") +
              "' style='border:1px solid var(--line);border-radius:10px;padding:10px 14px'><b>" +
              L[j] +
              "</b><span>" +
              esc(t) +
              "</span></div>",
          )
          .join("") +
        "</div>" +
        "<div class='exp'><b>Por quê:</b> " +
        esc(q.c) +
        "</div></div>"
      );
    })
    .join("");
  window.scrollTo(0, 0);
}
$("refazer").onclick = () => {
  $("fim").classList.add("hide");
  comecar.onclick();
};
$("outro").onclick = () => {
  $("fim").classList.add("hide");
  $("inicio").classList.remove("hide");
};
