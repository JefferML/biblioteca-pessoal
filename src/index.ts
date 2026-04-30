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

// function buscar por Titulo - Permite buscar o indice de um livro pelo titulo
function buscarPorTitulo(termo: string): number[]{
    const resultado: number[] = [];
    titulos.forEach((titulo,i) =>{
        if(titulo.toLowerCase().includes(termo.toLowerCase())){
            resultado.push(i);
        };
    });

    return resultado;
}

//function listar por Autor -  permite lsitar os livros de um autor
function listarPorAutor(autor: string): string[]{
    return autores.map((a,i) => ({ autor: a, titulo: titulos[i]})).filter(item => item.autor.toLowerCase() === autor.toLowerCase()).map(item => item.titulo);
}







// Teste
exibirBiblioteca();
adicionarLivro("Declinio de um homem", "Osamu dazai", 1900, 400);
exibirBiblioteca();
removerLivro(5);
exibirBiblioteca();

console.log('Busca por "o":', buscarPorTitulo('o'));
console.log('Livros de Tolkien:', listarPorAutor('J.R.R. Tolkien'));