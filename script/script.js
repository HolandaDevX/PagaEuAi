//Está funcão mostra o nome do arquivo selecionado
function getFileInput() {
    const inputFile = document.getElementById('input_file')
    const fileName = document.getElementById('file_name')

    if(inputFile.files.length > 0){
        fileName.textContent = inputFile.files[0].name
    }else{
        fileName.textContent = 'Nome do arquivo selecionado'
    }
}

