//Dados iniciais - Arrays
const titulos: string[] = [];
const autores: string[] = [];
const anos: number[] = [];
const paginas: number[] = [];
const lido: boolean[] = [];
const avaliacoes: number[] = [];

//Dados iniciais - Informações
titulos.push('O Hobbit', 'Clean Code', '1984', 'Dom Casmurro', 'O Nome do Vento');
autores.push('J.R.R. Tolkien', 'Robert C. Martin', 'George Orwell', 'Machado de Assis', 'Patrick Rothfuss');
anos.push(1937, 2008, 1949, 1899, 2007);
paginas.push(310, 464, 328, 256, 662);
lido.push(true, true, false, true, false);
avaliacoes.push(5, 4, 0, 5, 0);

//Cadastro e remoção


// function adiconar Livro - Adiciona um livro novo
function adicionarLivro(titulo: string, autor: string, ano: number, qtdePaginas: number): void{
    if(ano<=0 || qtdePaginas<=0){
        console.log('Ano e páginas devem ser maiores que Zero.');
        return;
    }
    titulos.push(titulo);
    autores.push(autor);
    anos.push(ano);
    paginas.push(qtdePaginas);
    lido.push(false);
    avaliacoes.push(0);
    console.log(`Livro "${titulo}" adicionado com sucesso.`);
}

// function remover Livro - remove um livro a partir do indice
function removerLivro(indice: number): void{
    if (indice<=0 || indice>=titulos.length){
        console.log('Índice inválido');
        return;
    }

    titulos.splice(indice,1);
    autores.splice(indice,1);
    anos.splice(indice,1);
    paginas.splice(indice,1);
    lido.splice(indice,1);
    avaliacoes.splice(indice,1);
}





//Consulta e exibição

// function exibir biblioteca - Exibe os livros e suas informações
function exibirBiblioteca(): void {
  console.log('\n=== MINHA BIBLIOTECA ===');
  titulos.forEach((titulo, i) => {
    const status = lido[i] ? `LIDO (${avaliacoes[i]}/5)` : 'PENDENTE';
    console.log(`${i + 1}. "${titulo}" (${anos[i]}) - ${autores[i]} - ${paginas[i]} pag - ${status}`);
  });
}

// function buscar por Titulo - Busca o indice de um livro pelo titulo
function buscarPorTitulo(termo: string): number[]{
    const resultado: number[] = [];
    titulos.forEach((titulo,i) =>{
        if(titulo.toLowerCase().includes(termo.toLowerCase())){
            resultado.push(i);
        };
    });

    return resultado;
}

//function listar por Autor -  Lista os livros de um autor
function listarPorAutor(autor: string): string[]{
    return autores.map((a,i) => ({ autor: a, titulo: titulos[i]})).filter(item => item.autor.toLowerCase() === autor.toLowerCase()).map(item => item.titulo);
}




// Status de leitura

//function marcar Como Lido - Marca um livro como lido e insere a avaliação
function marcarComoLido(indice: number, avaliacao: number): void{
    if(indice <0  || indice >= titulos.length){
        console.log('Indice inválido');
        return;
    };
    if(avaliacao <1 || avaliacao >5){
        console.log('Avaliação deve ser entre 1 e 5');
        return;
    };
    lido[indice] = true;
    avaliacoes[indice] = avaliacao;
    console.log(`"${titulos[indice]}" marcado como lido com nota ${avaliacao}.`);
}

// function listar Lidos - lista os livros lidos
function listarLidos(): string[]{
    return titulos.filter((_,i) => lido[i]);
}

// function listar Pendentes -  lista os livros lidos
function listarPendentes(): string[]{
    return titulos.filter((_,i) => !lido[i]);
}



// Estatisticas

// function total Livro - retorna o total de livros
function totalLivros(): number{
    return titulos.length;
}

// function total Lidos - retorna o total de livros lidos
function totalLidos(): number{
    return lido.filter(Boolean).length;
}

// function precentual Lidos- retorna o percentual de livros lidos
function percentualLidos(): number{
    return parseFloat(((totalLidos()/totalLivros())*100).toFixed(2));
}

//function media Avaliações - retorna a média das avaliações
function mediaAvaliacoes(): number{
    const soAvaliacoes = avaliacoes.filter((_,i) => lido[i]);
    if (soAvaliacoes.length ===0) return 0;
    const soma = soAvaliacoes.reduce((acc, val) => acc+val, 0);
    return parseFloat((soma / soAvaliacoes.length).toFixed(2));
}

//function livro Maior Avaliação - retorna o livro com maior avaliação
function livroMaiorAvaliacao(): string{
    const indice = avaliacoes.reduce((iMax, val, i, arr) => val > arr[iMax]? i : iMax, 0);
    return titulos[indice];    
}

//function total Pagians Lidas -  retorna o total de páginas lidas
function totalPaginasLidas(): number{
    return paginas.map((pag, i) => lido[i]? pag : 0).reduce((acc, pag) => acc+pag, 0);
}



// Classificação

// function exibir Por Decada -  Exibe os livros por década
function exibirPorDecada(): void{
    console.log('\n---POR DECADA---');
    const decadas: number[] = anos.map(ano => Math.floor(ano/10) * 10);
    const decadasUnicas = [...new Set(decadas)].sort((a,b) => a-b);

    decadasUnicas.forEach(decada => {
        const livrosDasDecadas = titulos.filter((_,i) => decadas[i] === decada);
        console.log(`${decada}s: ${livrosDasDecadas.join(',')}`);

    });
}


// Teste
exibirBiblioteca();
adicionarLivro("Declinio de um homem", "Osamu dazai", 1900, 400);
exibirBiblioteca();
removerLivro(5);
exibirBiblioteca();

console.log('Busca por "o":', buscarPorTitulo('o'));
console.log('Livros de Tolkien:', listarPorAutor('J.R.R. Tolkien'));


console.log(`Livros lidos: ${listarLidos()}`);
console.log(`Livros pendentes: ${listarPendentes()}`);


console.log('\n=== ESTATISTICAS ===');
console.log(`Total de livros: ${totalLivros()}`);
console.log(`Livros lidos: ${totalLidos()} (${percentualLidos()}%)`);
console.log(`Media das avaliacoes: ${mediaAvaliacoes()}`);
console.log(`Livro melhor avaliado: ${livroMaiorAvaliacao()}`);
console.log(`Total de paginas lidas: ${totalPaginasLidas()}`);


exibirPorDecada();