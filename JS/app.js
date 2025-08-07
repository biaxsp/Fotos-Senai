async function carregarDados(){
    const url = `https://servidor-fotos-back.onrender.com/fotos`

    const response = await fetch(url)
    const data = await response.json()

    
    return data
}


async function carregarImagensEDados(){
    const dados = await carregarDados()                                                                                                         

    const containerDeImagens = document.getElementById('container')
    containerDeImagens.innerHTML = ''

    dados.forEach(function(item){
        const imagens = document.createElement('div')
        imagens.classList.add('imagens')

        const img = document.createElement('img')
        img.src = item.url_imagem
        img.alt = item.legenda || ''

        const textos = document.createElement('div')
        textos.classList.add('textos')

        const h1Textos = document.createElement('h1')
        h1Textos.classList.add('tituloImg')
        h1Textos.textContent = item.legenda

        const pTextos = document.createElement('p')
        pTextos.classList.add('data')
        pTextos.textContent = item.data

        textos.appendChild(h1Textos)
        textos.appendChild(pTextos)
        imagens.appendChild(img)
        imagens.appendChild(textos)
        containerDeImagens.appendChild(imagens)
    })

    // --- SLIDE ---
    let slideAtual = 0;
    let imagensDivs = Array.from(containerDeImagens.getElementsByClassName('imagens'));
    imagensDivs.forEach((div, idx) => {
        div.style.display = idx === 0 ? 'block' : 'none';
    });

    function mostrarSlide(index) {
        imagensDivs.forEach(div => div.style.display = 'none');
        imagensDivs[index].style.display = 'block';
    }

    // Criar botões de navegação
    const setaEsquerda = document.createElement('button');
    setaEsquerda.textContent = '←';
    setaEsquerda.classList.add('seta-esquerda');

    const setaDireita = document.createElement('button');
    setaDireita.textContent = '→';
    setaDireita.classList.add('seta-direita');

    setaEsquerda.onclick = function() {
        slideAtual = (slideAtual - 1 + imagensDivs.length) % imagensDivs.length;
        mostrarSlide(slideAtual);
    };
    setaDireita.onclick = function() {
        slideAtual = (slideAtual + 1) % imagensDivs.length;
        mostrarSlide(slideAtual);
    };

    containerDeImagens.appendChild(setaEsquerda);
    containerDeImagens.appendChild(setaDireita);
}

carregarImagensEDados();