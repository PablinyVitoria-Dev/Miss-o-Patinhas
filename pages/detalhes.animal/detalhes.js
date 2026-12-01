const linkVoltar = document.querySelector(".voltar-mural");

if (linkVoltar && document.referrer) {
  const mural = new URL(linkVoltar.href);
  const paginaAnterior = new URL(document.referrer);

if (
  paginaAnterior.origin === mural.origin &&
  paginaAnterior.pathname === mural.pathname
){
  mural.search = paginaAnterior.search;
  linkVoltar.href = mural.href

   }
}
