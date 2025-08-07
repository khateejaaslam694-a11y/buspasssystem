const supabaseUrl = 'https://iteyqorpkvjumurlijod.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0ZXlxb3Jwa3ZqdW11cmxpam9kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0MTEzMTksImV4cCI6MjA2OTk4NzMxOX0.BShZ3vQe69ociuyzgwVdlUqeUI6SIidR_YK5p3xsuis';
const supabase = supabase.createClient(https://iteyqorpkvjumurlijod.supabase.co, eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0ZXlxb3Jwa3ZqdW11cmxpam9kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0MTEzMTksImV4cCI6MjA2OTk4NzMxOX0.BShZ3vQe69ociuyzgwVdlUqeUI6SIidR_YK5p3xsuis);

document.getElementById("bookForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const bus = document.getElementById("bus").value;
  const seats = parseInt(document.getElementById("seats").value);
  const price = bus === "101" ? 5 * seats : 10 * seats;

  const { data, error } = await supabase
    .from('tickets')
    .insert([{ name, bus, seats, price }]);

  if (error) alert("Error booking ticket!");
  else {
    document.getElementById("ticket").innerHTML = `
      <h2>🎟️ Booked!</h2>
      <p>Name: ${name}</p>
      <p>Bus: ${bus} ($${price})</p>
    `;
    document.getElementById("ticket").classList.remove("hidden");
  }
});