function PropsStateTable() {
  return (
    <section className="table-section">
      <h2>Props ve State Karşılaştırması</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Props</th>
              <th>State</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Dışarıdan gelen veridir.</td>
              <td>Component içinde tutulan veridir.</td>
            </tr>

            <tr>
              <td>Genellikle değiştirilemez.</td>
              <td>setState veya useState ile değiştirilebilir.</td>
            </tr>

            <tr>
              <td>Componentler arası veri taşımak için kullanılır.</td>
              <td>Kullanıcı etkileşimlerine göre ekranı günceller.</td>
            </tr>

            <tr>
              <td>Parent componentten child componente gönderilir.</td>
              <td>Componentin kendi içinde yönetilir.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default PropsStateTable;