
const form = document.getElementById("invoiceForm");
const output = document.getElementById("invoiceOutput");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const gstin = document.getElementById("gstin").value;
  const billDate = document.getElementById("billDate").value;
  const address = document.getElementById("address").value;
  const email = document.getElementById("email").value;
  const contact = document.getElementById("contact").value;
  const username = document.getElementById("username").value;
  const usage = document.getElementById("usage").value;
  const sac = document.getElementById("sac").value;
  const plan = document.getElementById("plan").value;
  const amount = document.getElementById("amount").value;
  const install = document.getElementById("install").value || 0;

  const net = parseFloat(amount) + parseFloat(install);
  output.innerHTML = `
    <div class="invoice-box" style="background-image: url('assets/bg.png');">
      <img src="assets/logo.jpg" class="logo" />
      <h1 class="center">KALPATHARU NETWORKS</h1>
      <p class="center">Sri Ranga Building, Opp. Sridevi Hospital, 1st Cross, M.G.Road, Tumkur.</p>
      <p class="center">E-mail : kalpatharunetworks@gmail.com &nbsp; Mob: 8197870722</p>
      <p class="right">Date: ${billDate}</p>
      <h3>Powered by BBNL</h3>
      <table>
        <tr><td><strong>Name:</strong> ${name}</td><td><strong>Customer GSTIN:</strong> ${gstin}</td><td><strong>Bill Date:</strong> ${billDate}</td></tr>
        <tr><td colspan="3"><strong>Address:</strong> ${address}</td></tr>
        <tr><td><strong>Email:</strong> ${email}</td><td><strong>Contact:</strong> ${contact}</td><td><strong>User Name:</strong> ${username}</td></tr>
      </table>
      <table>
        <tr><th>SL#</th><th>Particulars</th><th>SAC CODE</th><th>Plan Type</th><th>Amount(Rs)</th></tr>
        <tr><td>1</td><td>Usage for the month From ${usage}</td><td>${sac}</td><td>${plan}</td><td>${amount}</td></tr>
      </table>
      <table>
        <tr><td>Installation charges</td><td>${install}</td></tr>
        <tr><td>Deposit charges</td><td>0</td></tr>
        <tr><td>Router charges</td><td>0</td></tr>
        <tr><td>Other Charges</td><td>0</td></tr>
        <tr><td>Net Amount</td><td>${net}</td></tr>
        <tr><td>Paid Amount</td><td>${net}</td></tr>
      </table>
      <p class="note">*This is a computer generated receipt and does not require signature</p>
    </div>`;
});

function downloadPDF() {
  const { jsPDF } = window.jspdf;
  html2canvas(document.getElementById("invoiceOutput")).then(canvas => {
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    pdf.addImage(imgData, "PNG", 0, 0, 210, 297);
    pdf.save("kalpatharu-invoice.pdf");
  });
}
