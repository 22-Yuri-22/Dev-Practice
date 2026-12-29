import NovelBlog from './novelBlog'

function App() {
  const novel = {
    title: "Dune",
    author: "Frank Herbert",
    type: "Sci-Fi",
    description: "A desert planet politics epic."
  }

  return (
    <div className="app">
      <NovelBlog
        title={novel.title}
        author={novel.author}
        type={novel.type}
        description={novel.description}
      />
    </div>
  )
}

export default App