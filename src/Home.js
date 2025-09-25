import React from 'react'

function Home() {
  return (
    <div>
        <Routes>
            <Route path='/' element={<App />} />
             <Route path='/movies:id' element={<Description />} />
             <Route path='*' element={<Error />} />
        </Routes>
    </div>
  )
}

export default Home