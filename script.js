const linkProjet = document.getElementById("link-projetos")
const selectorProjet = document.getElementById("seletor-projetos")

linkProjet.addEventListener("click", selectCategoryProjet );


function selectCategoryProjet(event) {
event.preventDefault();
selectorProjet.hidden = !selectorProjet.hidden;

if (!selectorProjet.hidden){
  selectorProjet.focus();
}


} 

selectorProjet.addEventListener("change", () => {
  const categoriaId = selectorProjet.value;

  if (categoriaId === "") return;

  const categoria = document.getElementById(categoriaId);

  if (categoria) {
    categoria.scrollIntoView({ behavior: "smooth" });
    selectorProjet.hidden = true;
  }
});



