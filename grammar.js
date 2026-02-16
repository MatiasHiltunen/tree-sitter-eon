// Initial scaffold grammar for Eon.
// This intentionally starts conservative and should be hardened with corpus tests over time.

module.exports = grammar({
  name: "eon",

  extras: ($) => [/\s/, $.comment],

  rules: {
    source_file: ($) => choice($.document_map, $.document_stream, $._value),

    // Eon allows top-level key-value pairs without wrapping braces.
    document_map: ($) => repeat1($.pair),

    // Eon also supports a stream/list of top-level values.
    // We require at least two items to avoid ambiguity with a single top-level value.
    document_stream: ($) => seq($.list_item, $.list_item, repeat($.list_item)),

    list_item: ($) => seq($._value, optional(",")),

    pair: ($) =>
      seq(field("key", $._value), ":", field("value", $._value), optional(",")),

    _value: ($) =>
      choice($.identifier, $.number, $.string, $.list, $.map, $.variant),

    list: ($) => seq("[", repeat($.list_item), "]"),

    map: ($) => seq("{", repeat($.pair), "}"),

    variant: ($) => seq(field("name", $.string), "(", repeat($.list_item), ")"),

    comment: (_) => token(seq("//", /.*/)),

    identifier: (_) => /[A-Za-z_][A-Za-z0-9_]*/,

    number: (_) =>
      /(?:[+-]?(?:0x[0-9A-Fa-f_]+|0b[01_]+|[0-9][0-9_]*(?:\.[0-9_]+)?(?:[eE][+-]?[0-9_]+)?)|[+-](?:inf|nan))/,

    string: (_) =>
      token(
        choice(
          /"""([^"]|"[^"]|""[^"])*"""/,
          /'''([^']|'[^']|''[^'])*'''/,
          /"([^"\\\n]|\\.)*"/,
          /'[^'\n]*'/
        )
      ),
  },
});
