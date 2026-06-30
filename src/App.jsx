import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  return (
    <>
      <header>
        <div className="container">
          <nav>
            <div className="logo">SGT</div>

            <ul>
              <li><a href="#projeto">Projeto</a></li>
              <li><a href="#ods">ODS 4</a></li>
              <li><a href="#equipe">Equipe</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>

        <section className="hero container">

          <div className="hero-text">
            <h1>SGT</h1>

            <h2>Sistema de Gerenciamento de Tarefas</h2>

            <p>
              O SGT é um sistema desenvolvido para auxiliar estudantes e
              professores na organização de tarefas, atividades e prazos,
              promovendo uma rotina de estudos mais organizada e eficiente.
            </p>

            <a href="#projeto" className="btn">
              Conhecer o Projeto
            </a>
          </div>

          <div className="hero-img">
            <img src={heroImg} alt="Sistema de Gerenciamento de Tarefas" />
          </div>

        </section>

        <section id="projeto">

          <div className="container">

            <h2 className="titulo">Sobre o Projeto</h2>

            <div className="cards">

              <div className="card">
                <h3>📅 Organização</h3>

                <p>
                  Planejamento de tarefas, controle de atividades e gerenciamento
                  de prazos para estudantes e professores.
                </p>
              </div>

              <div className="card">
                <h3>✅ Tarefas</h3>

                <p>
                  Acompanhamento das atividades escolares de forma prática,
                  organizada e eficiente.
                </p>
              </div>

              <div className="card">
                <h3>📚 Aprendizado</h3>

                <p>
                  Incentiva hábitos de estudo, planejamento e produtividade
                  durante todo o período letivo.
                </p>
              </div>

            </div>

          </div>

        </section>

        <section id="ods">

          <div className="container">

            <div className="ods">

              <h2>Inspirado no ODS 4 – Educação de Qualidade</h2>

              <p>
                Este projeto é inspirado no Objetivo de Desenvolvimento
                Sustentável 4 da ONU, que busca garantir educação inclusiva,
                equitativa e de qualidade para todos. O SGT contribui para esse
                objetivo ao incentivar organização, planejamento e
                acompanhamento das atividades escolares.
              </p>

            </div>

          </div>

        </section>

        <section id="equipe">

          <div className="container">

            <h2 className="titulo">Equipe</h2>

            <div className="cards">

              <div className="card equipe">

                <h3>Integrantes</h3>

                <ul>
                  <li>Antônio – Nº 1</li>
                  <li>Deryk – Nº 4</li>
                  <li>Eloá – Nº 5</li>
                  <li>Ester – Nº 6</li>
                  <li>Ewerton – Nº 7</li>
                  <li>Sthephany – Nº 28</li>
                </ul>

                <div className="turma">
                  Turma: INF2GT
                </div>

              </div>

              <div className="card">

                <h3>🎯 Objetivo</h3>

                <p>
                  Desenvolver uma plataforma moderna para facilitar a
                  organização das atividades escolares, promovendo produtividade,
                  planejamento e uma educação de qualidade alinhada ao ODS 4.
                </p>

              </div>

            </div>

          </div>

        </section>

      </main>

      <footer>
        <p>
          SGT • Sistema de Gerenciamento de Tarefas <br />
          Trabalho de Conclusão de Curso • INF2GT
        </p>
      </footer>
    </>
  );
}

export default App;