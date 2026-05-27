// Get sidebar links and content div
const links = document.querySelectorAll(".sidebar ul li a");
const contentDiv = document.getElementById("dashboard-content");

// Add click event to each link
links.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const section = link.getAttribute("data-section");

        // Fetch data for the selected section
        fetch(`http://localhost:5500/${section}`)
            .then(response => response.json())
            .then(data => {
                // Clear previous content
                contentDiv.innerHTML = `<h2>${section.replace('_', ' ').toUpperCase()}</h2>`;

                // Create a table to display data
                const table = document.createElement("table");
                table.border = "1";

                // Add table headers
                const headers = Object.keys(data[0] || {});
                const headerRow = document.createElement("tr");
                headers.forEach(header => {
                    const th = document.createElement("th");
                    th.textContent = header;
                    headerRow.appendChild(th);
                });
                table.appendChild(headerRow);

                // Add table rows
                data.forEach(row => {
                    const tr = document.createElement("tr");
                    headers.forEach(header => {
                        const td = document.createElement("td");
                        td.textContent = row[header];
                        tr.appendChild(td);
                    });
                    table.appendChild(tr);
                });

                contentDiv.appendChild(table);
            })
            .catch(error => {
                contentDiv.innerHTML = `<p>Error loading data: ${error.message}</p>`;
            });
    });
});
