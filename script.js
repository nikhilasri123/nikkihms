document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    const toggleBtn = document.getElementById("sidebarToggle");

    // Add overlay element for mobile
    const overlay = document.createElement("div");
    overlay.classList.add("overlay");
    document.body.appendChild(overlay);

    toggleBtn.addEventListener("click", () => {
        if (window.innerWidth > 992) {
            // Desktop: collapse/expand
            sidebar.classList.toggle("collapsed");
        } else {
            // Mobile: slide in/out
            sidebar.classList.toggle("open");
            overlay.classList.toggle("active");
        }
    });

    // Close sidebar when overlay is clicked (mobile)
    overlay.addEventListener("click", () => {
        sidebar.classList.remove("open");
        overlay.classList.remove("active");
    });
});

function logout() {
    window.location.href = "index.html";
}

// Tab toggle
document.querySelectorAll('.trapezium-tab').forEach(tab => {
    tab.addEventListener('click', function () {
        document.querySelectorAll('.trapezium-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
    });
});

// Form handling
document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('#createTrainingModal form');
    const tableBody = document.querySelector('.table tbody');
    let serialNo = tableBody ? tableBody.rows.length : 0;

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        serialNo++;

        const title = document.getElementById('trainingTitle').value;
        const dept = document.getElementById('department').value;
        const desig = document.getElementById('designation').value;
        const trainer = document.getElementById('trainer').value;
        const trainees = Array.from(document.getElementById('trainees').selectedOptions).map(opt => opt.value).join(', ');

        const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

        const newRow = document.createElement('tr');
        newRow.innerHTML = `
        <td>${serialNo}</td>
        <td>${title}</td>
        <td>${dept}</td>
        <td>${desig}</td>
        <td>${trainer}</td>
        <td>${trainees}</td>
        <td>${today}</td>
        <td>${today}</td>
        <td><span class="status-active">Active</span></td>
        <td>
          <button class="btn btn-success btn-sm" aria-label="View"><i class="fas fa-eye"></i></button>
          <button class="btn btn-primary btn-sm" aria-label="Edit"><i class="fas fa-edit"></i></button>
          <button class="btn btn-danger btn-sm delete-btn" aria-label="Delete"><i class="fas fa-trash"></i></button>
        </td>
      `;
        tableBody.appendChild(newRow);

        bootstrap.Modal.getInstance(document.getElementById('createTrainingModal')).hide();
        form.reset();
    });

    // Delete row
    tableBody.addEventListener('click', function (e) {
        if (e.target.closest('.delete-btn')) {
            e.target.closest('tr').remove();
        }
    });
});
$(document).ready(function() {
    $('#trainees').multiselect({
      includeSelectAllOption: true,
      buttonWidth: '100%',
      nonSelectedText: 'Select Trainees'
    });
  });