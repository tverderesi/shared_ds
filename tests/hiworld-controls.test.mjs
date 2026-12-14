import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { buttonClass, ButtonIcon, CountedButton, Field, FormRoot, InputField, TextAreaField } from "@tverderesi/tessellate/hiworld/controls";

test("preserves HiWorld button styling, decorative icon and a visible count of zero", () => {
  assert.equal(buttonClass({ color: "red", basic: true, icon: "heart", labelPosition: "left" }), "ui red basic labeled icon button");
  assert.equal(render(h(CountedButton, { color: "red", count: 0 },
    h("button", { className: "ui red button", type: "button", "aria-label": "Like" }, h(ButtonIcon, { name: "heart" })))),
  '<div class="ui right labeled button"><button class="ui red button" type="button" aria-label="Like"><i aria-hidden="true" class="heart icon"></i></button><span class="ui red basic left pointing label">0</span></div>');
});

test("native form keeps classes and attributes while an error links to its labeled field", () => {
  const html = render(h(FormRoot, { className: "extra", action: "/submit" },
    h(InputField, { id: "email", label: "Email", error: true,
      renderInput: props => h("input", { ...props, name: "email", type: "email", required: true }) })));
  assert.match(html, /<form class="ui form extra" action="\/submit"><div class="field error"><label for="email">Email<\/label>/);
  assert.match(html, /id="email" aria-invalid="true"/);
  assert.match(html, /name="email"/);
});

test("implicit ids are unique and empty validity does not create an ARIA error", () => {
  const make = label => h(InputField, { label, renderInput: props => h("input", props) });
  const html = render(h(Field, null, make("First"), make("Second")));
  const ids = [...html.matchAll(/for="([^"]+)"/g)].map(x => x[1]);
  assert.equal(new Set(ids).size, 2);
  for (const id of ids) assert.ok(html.includes(`id="${id}"`));
  assert.doesNotMatch(html, /aria-invalid/);
});

test("textarea defaults can be overridden by the caller", () => {
  assert.equal(render(h(TextAreaField, { className: "compose", error: true,
    renderTextArea: props => h("textarea", { ...props, rows: 5, name: "post" }) })),
  '<div class="field error compose"><textarea rows="5" aria-invalid="true" name="post"></textarea></div>');
});
