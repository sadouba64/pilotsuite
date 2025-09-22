document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message envoyé avec succès !");
  this.reset();
});
<script>
  function updateCashBalance() {
    // Simuler un solde mis à jour dynamiquement
    const newBalance = Math.floor(Math.random() * 100000) + 10000;
    document.getElementById('cashBalance').innerText = newBalance.toLocaleString() + " FCFA";
  }

  // Initialiser automatiquement à l'ouverture de la page
  document.addEventListener("DOMContentLoaded", updateCashBalance);
</script>


