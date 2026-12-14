import { strict as assert } from "node:assert";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Pagination } from "../dist/Pagination.js";
import { Stepper } from "../dist/Stepper.js";

const navigation = {
  page: 1, pageCount: 3, onPageChange() {}, label: "Resultados",
  previousLabel: "Anterior", nextLabel: "Próxima", position: "Página 1 de 3",
};

test("pagination renders a labeled landmark, native boundaries and caller-owned status", () => {
  const markup = renderToStaticMarkup(createElement(Pagination, navigation));
  assert.match(markup, /<nav aria-label="Resultados">/);
  assert.match(markup, /<button type="button" aria-label="Anterior" disabled=""/);
  assert.match(markup, /<span role="status">Página 1 de 3<\/span>/);
  assert.match(markup, /<button type="button" aria-label="Próxima">/);
  assert.equal(renderToStaticMarkup(createElement(Pagination, { ...navigation, pageCount: 1 })), "");
});

test("pagination provides control slots without emitting out-of-bounds transitions", () => {
  const transitions = [];
  const controls = {};
  const renderControl = (direction, props) => {
    controls[direction] = props;
    return createElement("button", props, direction);
  };
  const onPageChange = (page) => transitions.push(page);
  for (const page of [1, 2, 3]) {
    renderToStaticMarkup(createElement(Pagination, { ...navigation, page, onPageChange, renderControl }));
    controls.previous.onClick();
    controls.next.onClick();
  }
  assert.deepEqual(transitions, [2, 1, 3, 2]);
});

test("stepper reports only the current step, in caller-defined order", () => {
  const markup = renderToStaticMarkup(createElement(Stepper, {
    steps: ["one", "two", "three"], currentStep: "two", label: "Etapas",
    className: "sequence", stepClassName: "cell", renderStep: (step, index) => `${index + 1}: ${step}`,
  }));
  assert.equal(markup, '<ol aria-label="Etapas" class="sequence"><li class="cell">1: one</li><li aria-current="step" class="cell">2: two</li><li class="cell">3: three</li></ol>');
});
