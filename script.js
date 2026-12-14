function calcularIdade(animal, fator, emoji){
    const idade_usuario = document.querySelector("#idade").value
    const idade_final = fator*idade_usuario

    document.querySelector("#resultado").textContent = 
    'Você tem ' + idade_final + ' anos de ' + animal + ' ! ' + emoji;

}

const botao = document.getElementById('botao-tema');
const html = document.documentElement;

botao.addEventListener('click', () =>{
    html.classList.toggle('escuro');

    if(html.classList.contains('escuro')){
        botao.innerHTML = '☀️ Claro';
        localStorage.setItem('tema', 'escuro');

    } else{
        botao.innerHTML = '🌙 Escuro';
        localStorage.setItem('tema', 'claro');

    }
});