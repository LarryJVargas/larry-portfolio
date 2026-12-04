import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, qaAreas, tr } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return qaAreas.map((area) => ({ slug: area.slug }));
}

export default async function QADetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const area = qaAreas.find((item) => item.slug === slug);
  if (!isLocale(locale) || !area) notFound();

  return (
    <article className="inner detail">
      <Link className="text-link" href={`/${locale}/quality-assurance`}>
        ← QA Lab
      </Link>
      <h1>{tr(locale, area.title)}</h1>
      <p className="intro">{tr(locale, area.description)}</p>
      <section className="tile">
        <h2>{tr(locale, ["Metodología", "Methodology"])}</h2>
        <p>{tr(locale, area.method)}</p>
        <ul className="tags">
          {area.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </section>
      <section className="tile">
        <h2>{tr(locale, ["Evidencia", "Evidence"])}</h2>

        {area.slug === "functional-testing" ? (
          <>
            <div className="mb-6 border-b border-white/10 pb-5">
              <h3>GregOlsen.PhotoStudio</h3>

              <p className="muted">
                {tr(locale, [
                  "Ejercicio de QA funcional en a1qa sobre un sitio de fotografía con un flujo de reserva de sesiones.",
                  "Functional QA exercise at a1qa on a photography website with a session booking workflow.",
                ])}
              </p>

              <p>
                <strong>
                  {tr(locale, [
                    "Revisión de requisitos",
                    "Requirements review",
                  ])}
                </strong>
                {" · "}
                {tr(locale, [
                  "Identifiqué contradicciones y comportamientos sin definir, como el cambio de ubicación desde el encabezado.",
                  "I identified contradictions and undefined behaviors, including how users were meant to change location from the header.",
                ])}
              </p>

              <p>
                <strong>
                  {tr(locale, [
                    "Diseño y ejecución",
                    "Test design and execution",
                  ])}
                </strong>
                {" · "}
                {tr(locale, [
                  "Preparé una matriz de aceptación con 31 verificaciones, de las cuales 23 pasaron y 8 fallaron. También documenté 37 escenarios del módulo de reservas en un relevamiento separado.",
                  "I prepared an acceptance matrix with 31 checks. Of those, 23 passed and 8 failed. I also documented 37 scenarios for the booking module in a separate test survey.",
                ])}
              </p>

              <p>
                <strong>
                  {tr(locale, ["Reporte de calidad", "Quality report"])}
                </strong>
                {" · "}
                {tr(locale, [
                  "Analicé 44 defectos registrados en Jira y agrupé los hallazgos por módulo y severidad para señalar dónde se concentraban los riesgos.",
                  "I analyzed 44 defects recorded in Jira and grouped the findings by module and severity to identify where risks were concentrated.",
                ])}
              </p>
            </div>
            <h3>
              {tr(locale, [
                "Notes App · Una edición persiste al recargar",
                "Notes App · An edit persists after reload",
              ])}
            </h3>
            <p className="muted">
              {tr(locale, [
                "Entorno local en Chrome, con una base SQLite y datos de prueba.",
                "Local environment in Chrome, with a SQLite database and test data.",
              ])}
            </p>
            <p>
              <strong>{tr(locale, ["Precondición", "Precondition"])}</strong>
              {" · "}
              {tr(locale, [
                "Existe una nota titulada «Preparar portfolio».",
                "A note titled “Preparar portfolio” exists.",
              ])}
            </p>
            <p>
              <strong>{tr(locale, ["Pasos", "Steps"])}</strong>
              {" · "}
              {tr(locale, [
                "Editar el título a «Preparar portfolio y CV», guardar y recargar la página.",
                "Change the title to “Preparar portfolio y CV,” save, and reload the page.",
              ])}
            </p>
            <p>
              <strong>
                {tr(locale, ["Resultado esperado", "Expected result"])}
              </strong>
              {" · "}
              {tr(locale, [
                "La lista muestra la nota con el título actualizado después de recargar.",
                "The list shows the note with the updated title after reload.",
              ])}
            </p>
            <p>
              <strong>
                {tr(locale, ["Resultado observado", "Observed result"])}
              </strong>
              {" · "}
              {tr(locale, [
                "La nota conservó el título actualizado. Prueba aprobada.",
                "The note retained the updated title. Test passed.",
              ])}
            </p>
            <Link className="text-link" href={`/${locale}/projects/notes-app`}>
              {tr(locale, [
                "Ver la captura en el caso de estudio",
                "View the screenshot in the case study",
              ])}
            </Link>
          </>
        ) : area.slug === "mobile-testing" ? (
          <>
            <h3>
              {tr(locale, [
                "Práctica de QA en Android y web responsive",
                "Android and responsive web testing exercise",
              ])}
            </h3>

            <p>
              <strong>Android</strong>
              {" · "}
              {tr(locale, [
                "Registré un recorrido de Instagram en un dispositivo físico. Tomé capturas con los botones del equipo, grabé la pantalla con los toques visibles y reuní evidencia técnica mediante Android Studio, ADB y Logcat.",
                "I recorded a walkthrough of Instagram on a physical Android device. I took screenshots using the device buttons, recorded the screen with touch gestures visible, and collected technical evidence using Android Studio, ADB, and Logcat.",
              ])}
            </p>

            <p>
              <strong>Responsive web</strong>
              {" · "}
              {tr(locale, [
                "Revisé Forkify y Test Dinner en tres anchos de pantalla: 1280 px en escritorio, 768 px en tablet y 375 px en móvil. Guardé una captura por sitio y ancho para comparar las vistas.",
                "I reviewed Forkify and Test Dinner at three viewport widths: 1280 px on desktop, 768 px on tablet, and 375 px on mobile. I saved a screenshot for each site and width so the layouts could be compared.",
              ])}
            </p>

            <p className="muted">
              {tr(locale, [
                "El informe reúne seis capturas responsive y documenta las grabaciones y los registros de Android.",
                "The report includes six responsive screenshots and documents the Android recordings and logs.",
              ])}
            </p>
          </>
        ) : (
          <>
            <h3>
              {tr(locale, [
                "RetailFlow AI · Validación del alta de productos",
                "RetailFlow AI · Product creation validation",
              ])}
            </h3>

            <p className="muted">
              {tr(locale, [
                "Pruebas automatizadas de POST /products con Pytest y un cliente de pruebas de FastAPI.",
                "Automated tests for POST /products using Pytest and the FastAPI test client.",
              ])}
            </p>

            <p>
              <strong>{tr(locale, ["SKU duplicado", "Duplicate SKU"])}</strong>
              {" · "}
              {tr(locale, [
                "Intenté registrar un producto con un SKU existente. La API rechazó el alta con HTTP 409 (conflicto).",
                "I tried to create a product with an existing SKU. The API rejected the request with HTTP 409 (Conflict).",
              ])}
            </p>

            <p>
              <strong>
                {tr(locale, ["Stock negativo", "Negative stock"])}
              </strong>
              {" · "}
              {tr(locale, [
                "Envié un producto con stock inicial negativo. La API rechazó los datos con HTTP 422 (error de validación).",
                "I submitted a product with negative starting stock. The API rejected the input with HTTP 422 (validation error).",
              ])}
            </p>

            <p>
              {tr(locale, [
                "Ambos casos forman parte de la regresión automatizada local de la v1.0.0, que registró 123 de 123 pruebas aprobadas.",
                "Both cases are part of the v1.0.0 local automated regression suite, which passed all 123 tests.",
              ])}
            </p>

            <Link
              className="text-link"
              href={`/${locale}/projects/retailflow-ai`}
            >
              {tr(locale, [
                "Ver el caso de estudio de RetailFlow AI",
                "View the RetailFlow AI case study",
              ])}
            </Link>
          </>
        )}
      </section>
    </article>
  );
}
