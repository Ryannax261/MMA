// Bandeau noir en haut de chaque page intérieure (comme les pages de MMA Factory)
const Page = ({ titre, children }) => (
  <>
    <header className="entete"><h1>{titre}</h1></header>
    <section className="page">{children}</section>
  </>
)

export default Page
