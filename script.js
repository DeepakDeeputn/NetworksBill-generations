// Allowed user credentials
const allowedUsers = [
  { username: 'user1', password: 'pass1' },
  { username: 'user2', password: 'pass2' }
];

// Handle Login
function login() {
  const u = document.getElementById('username').value.trim();
  const p = document.getElementById('password').value.trim();

  if ((u === 'admin' && p === 'admin123') || (u === 'user' && p === 'user123')) {
    // Hide login section
    document.getElementById('login-container').style.display = 'none';
    // Show invoice form section
    document.getElementById('form-container').style.display = 'flex';
    document.getElementById('login-error').textContent = ''; // clear error if any
  } else {
    // Show error message
    document.getElementById('login-error').textContent = 'Invalid username or password';
  }
}

// Handle Invoice Generation
document.getElementById('invoiceForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const formData = new FormData(e.target);

  const invoiceHTML = `
    <div id="invoice" style="
      background: #fff;
      font-family: 'Times New Roman', Times, serif;
      padding: 20px;
      width: 700px;
      margin: auto;
      position: relative;
      box-sizing: border-box;
      min-height: 900px;
    ">
      <img src="kalp.jpeg" alt="Watermark" style="
        position: absolute;
        top: 50%;
        left: 50%;
        width: 600px;
        height: auto;
        opacity: 0.1;
        transform: translate(-50%, -50%);
        z-index: 0;
        pointer-events: none;
      "/>
      <div style="position: relative; z-index: 1;">
        <h1 style="text-align: center; font-weight: bold;">KALPATHARU NETWORKS</h1>
        <p style="text-align: center; font-weight: bold;">Sri Ranga Building, Opp. Sridevi Hospital, 1st Cross, M.G.Road, Tumkur.</p>
        <p style="text-align: center; font-weight: bold;">Email: kalpatharunetworks@gmail.com | Mobile: 8197870722</p>
        <hr />
        <h2 style="text-align: center;">INVOICE</h2>
        <h3><strong>Customer Details</strong></h3>
        <table border="1" cellpadding="5" cellspacing="0" width="100%">
          <tbody>
            <tr><td><strong>Name</strong></td><td>${formData.get('name')}</td></tr>
            <tr><td><strong>GSTIN</strong></td><td>${formData.get('gstin')}</td></tr>
            <tr><td><strong>Bill Date</strong></td><td>${formData.get('billDate')}</td></tr>
            <tr><td><strong>Address</strong></td><td>${formData.get('address')}</td></tr>
            <tr><td><strong>Email</strong></td><td>${formData.get('email')}</td></tr>
            <tr><td><strong>Contact</strong></td><td>${formData.get('contact')}</td></tr>
            <tr><td><strong>User Name</strong></td><td>${formData.get('username')}</td></tr>
          </tbody>
        </table>

        <h3 style="margin-top: 20px;"><strong>Service Details</strong></h3>
        <table border="1" cellpadding="5" cellspacing="0" width="100%">
          <thead>
            <tr>
              <th>SL#</th>
              <th>Particulars</th>
              <th>SAC CODE</th>
              <th>Plan Type</th>
              <th>Amount (Rs)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>${formData.get('fromMonth')}</td>
              <td>${formData.get('sac')}</td>
              <td>${formData.get('planType')}</td>
              <td>${formData.get('amount')}</td>
            </tr>
          </tbody>
        </table>

        <h3 style="margin-top: 20px;"><strong>Charges</strong></h3>
        <table border="1" cellpadding="5" cellspacing="0" width="100%">
          <tbody>
            <tr><td><strong>Installation charges</strong></td><td>₹${formData.get('installation')}</td></tr>
            <tr><td><strong>Deposit charges</strong></td><td>₹${formData.get('deposit')}</td></tr>
            <tr><td><strong>Router charges</strong></td><td>₹${formData.get('router')}</td></tr>
            <tr><td><strong>Other charges</strong></td><td>₹${formData.get('other')}</td></tr>
            <tr><td><strong>Net Amount</strong></td><td>₹${calculateNetAmount(formData)}</td></tr>
            <tr><td><strong>Paid Amount</strong></td><td>₹${formData.get('paid')}</td></tr>
          </tbody>
        </table>

        <p style="text-align: center; font-style: italic; margin-top: 30px; color: #555;">
          *This is a computer generated receipt and does not require signature
        </p>
      </div>
    </div>
  `;

  const invoiceOutput = document.getElementById('invoiceOutput');
  invoiceOutput.innerHTML = invoiceHTML;

  document.getElementById('downloadAgainBtn').style.display = 'block';
});

// Helper: Calculate Total
function calculateNetAmount(formData) {
  const base = parseFloat(formData.get('amount')) || 0;
  const installation = parseFloat(formData.get('installation')) || 0;
  const deposit = parseFloat(formData.get('deposit')) || 0;
  const router = parseFloat(formData.get('router')) || 0;
  const other = parseFloat(formData.get('other')) || 0;
  return (base + installation + deposit + router + other).toFixed(2);
}

// PDF Generator Function
function generatePDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF('p', 'pt', 'a4');
  const invoice = document.getElementById('invoice');

  if (!invoice) {
    alert("Please generate the invoice first.");
    return;
  }

  html2canvas(invoice, { scale: 2 }).then(canvas => {
    const imgData = canvas.toDataURL('image/png');
    const pdfWidth = doc.internal.pageSize.getWidth();
    const pdfHeight = doc.internal.pageSize.getHeight();

    const imgProps = {
      width: canvas.width,
      height: canvas.height,
    };
    const ratio = Math.min(pdfWidth / imgProps.width, pdfHeight / imgProps.height);
    const imgWidth = imgProps.width * ratio;
    const imgHeight = imgProps.height * ratio;

    doc.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    doc.save('kalpatharu_invoice.pdf');
  });
}
