function Home() {
  return (
    <>
      <main>
        <h1>Discover all BMW models.</h1>
        <p>Explore the entire BMW model range and find the vehicle that perfectly matches your preferences and needs.</p>
        <article>
          <aside>
            <h1 >Categoirs</h1>
            <section className="Categoris">
              <div>Suv</div>
              <div>Sedan</div>
              <div>Coupe</div>
              <div>Convertible</div>
            </section>
            <h1 >Serie</h1>
            <section className="Serie">
              <div>1</div>
              <div>2</div>
              <div>3</div>
              <div>4</div>
              <div>5</div>
              <div>6</div>
            </section>
            <h1>Drivetrain variants</h1>
            <section className="Drivetrain">
              <div>Electric</div>
              <div>Hybrid</div>
              <div>Petrol</div>
              <div>Diesle</div>
            </section>
          </aside>


          <aside>
            <h1>Full Electric</h1>
            <section className="Full">
              <div>
                <h3>
                  <b>SUV</b>
                  <i>New</i>
                </h3>
                <h2>iX1 LWB</h2>
                <p>Models</p>
                <img src="https://sp.yimg.com/ib/th/id/OIP.-GwyAQB5-VnWjL0mt2Gs7gAAAA?pid=Api&w=148&h=148&c=7&dpr=2&rs=1"></img>
                <p className="electric">Electric</p>
              </div>

              <div>
                <h3>
                  <b>SUV</b>
                  <i>New</i>
                </h3>
                <h2>i7</h2>
                <p>Models</p>
                <img src="https://sp.yimg.com/ib/th/id/OIP.RYL5RaK2vAWQ8mwEKThhgwHaE8?pid=Api&w=148&h=148&c=7&dpr=2&rs=1"></img>
                <p className="electric">Electric</p>
              </div>
              <div>
                <h3>
                  <b>SUV</b>
                  <i>New</i>
                </h3>
                <h2>i5</h2>
                <p>Models</p>
                <img src="https://tse4.mm.bing.net/th/id/OIP.9L7K4iSLUKNRUBj_gG0QQQHaEK?r=0&pid=Api&h=220&P=0"></img>
                <p className="electric">Electric</p>
              </div>
              <div>
                <h3>
                  <b>SUV</b>
                  <i>New</i>
                </h3>
                <h2>i5 M60</h2>
                <p>Models</p>
                <img src="https://tse1.mm.bing.net/th/id/OIP.3hir7aqKKmTGnjJvPoBF9QHaE8?r=0&pid=Api&h=220&P=0"></img>
                <p className="electric">Electric</p>
              </div>
            </section>

          </aside>
        </article>
      </main>
    </>
  )
}
export default Home