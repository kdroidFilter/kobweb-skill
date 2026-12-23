// css2kobweb by opletter (MIT, see css2kobweb.LICENSE), compiled from https://github.com/opletter/css2kobweb at f6f2ecc, with a command line that lists what it loses.
//region block: polyfills
(function () {
  if (typeof Math.imul === 'undefined') {
    Math.imul = function imul(a, b) {
      return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
    };
  }
}());
(function () {
  if (typeof ArrayBuffer.isView === 'undefined') {
    ArrayBuffer.isView = function (a) {
      return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
    };
  }
}());
(function () {
  if (typeof Array.prototype.fill === 'undefined') {
    // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
    Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
      // Steps 1-2.
      if (this == null) {
        throw new TypeError('this is null or not defined');
      }
      var O = Object(this); // Steps 3-5.
      var len = O.length >>> 0; // Steps 6-7.
      var start = arguments[1];
      var relativeStart = start >> 0; // Step 8.
      var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
      var end = arguments[2];
      var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
      var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
      while (k < finalValue) {
        O[k] = value;
        k++;
      }
      ; // Step 13.
      return O;
    }});
  }
  [Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
    if (typeof TypedArray.prototype.fill === 'undefined') {
      Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
    }
  });
}());
(function () {
  if (typeof Math.clz32 === 'undefined') {
    Math.clz32 = function (log, LN2) {
      return function (x) {
        var asUint = x >>> 0;
        if (asUint === 0) {
          return 32;
        }
        return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
      };
    }(Math.log, Math.LN2);
  }
}());
(function () {
  if (typeof String.prototype.endsWith === 'undefined') {
    Object.defineProperty(String.prototype, 'endsWith', {value: function (searchString, position) {
      var subjectString = this.toString();
      if (position === undefined || position > subjectString.length) {
        position = subjectString.length;
      }
      position -= searchString.length;
      var lastIndex = subjectString.indexOf(searchString, position);
      return lastIndex !== -1 && lastIndex === position;
    }});
  }
}());
(function () {
  if (typeof String.prototype.startsWith === 'undefined') {
    Object.defineProperty(String.prototype, 'startsWith', {value: function (searchString, position) {
      position = position || 0;
      return this.lastIndexOf(searchString, position) === position;
    }});
  }
}());
//endregion
(function (_, Fs) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForInterface(Comparable, 'Comparable');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(Exception, 'Exception', Exception$Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException$RuntimeException_init_$Create$, Exception);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException$UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException$IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException$NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException$IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException$ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException$ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException$NumberFormatException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(Error_0, 'Error', Error$Error_init_$Create$, Error);
  initMetadataForClass(NoClassDefFoundError, 'NoClassDefFoundError', VOID, Error_0);
  initMetadataForClass(ExceptionInInitializerError, 'ExceptionInInitializerError', VOID, Error_0);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException$NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException$ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(asSequence$$inlined$Sequence$1);
  initMetadataForClass(asIterable$$inlined$Iterable$1);
  initMetadataForCompanion(Char$Companion);
  initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(Map$Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForInterface(MutableIterable, 'MutableIterable');
  initMetadataForCompanion(Enum$Companion);
  initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
  initMetadataForCompanion(Long$Companion);
  initMetadataForClass(Long, 'Long', VOID, Number_0, [Comparable]);
  initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
  initMetadataForClass(ToStringTableEntry, 'ToStringTableEntry');
  initMetadataForObject(Digit, 'Digit');
  initMetadataForObject(Letter, 'Letter');
  initMetadataForInterface(Comparator, 'Comparator');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [Collection, MutableIterable]);
  initMetadataForClass(AbstractMutableList$IteratorImpl, 'IteratorImpl');
  initMetadataForClass(AbstractMutableList$ListIteratorImpl, 'ListIteratorImpl', VOID, AbstractMutableList$IteratorImpl);
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [KtList, Collection, MutableIterable]);
  initMetadataForInterface(RandomAccess, 'RandomAccess');
  initMetadataForClass(AbstractMutableList$SubList, 'SubList', VOID, AbstractMutableList, [RandomAccess]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [KtSet, Collection, MutableIterable]);
  initMetadataForCompanion(ArrayList$Companion);
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList$ArrayList_init_$Create$, AbstractMutableList, [KtList, Collection, MutableIterable, RandomAccess]);
  initMetadataForClass(HashMap, 'HashMap', HashMap$HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
  initMetadataForClass(HashMapKeys, 'HashMapKeys', VOID, AbstractMutableSet, [KtSet, Collection, MutableIterable]);
  initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [Collection, MutableIterable]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, Collection, MutableIterable]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashMapKeysDefault$iterator$1);
  initMetadataForClass(HashMapKeysDefault, 'HashMapKeysDefault', VOID, AbstractMutableSet);
  initMetadataForClass(HashMapValuesDefault$iterator$1);
  initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
  initMetadataForClass(HashSet, 'HashSet', HashSet$HashSet_init_$Create$, AbstractMutableSet, [KtSet, Collection, MutableIterable]);
  initMetadataForCompanion(InternalHashMap$Companion);
  initMetadataForClass(InternalHashMap$Itr, 'Itr');
  initMetadataForClass(InternalHashMap$KeysItr, 'KeysItr', VOID, InternalHashMap$Itr);
  initMetadataForClass(InternalHashMap$ValuesItr, 'ValuesItr', VOID, InternalHashMap$Itr);
  initMetadataForClass(InternalHashMap$EntriesItr, 'EntriesItr', VOID, InternalHashMap$Itr);
  initMetadataForClass(InternalHashMap$EntryRef, 'EntryRef', VOID, VOID, [Map$Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.s();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) && isInterface(entry, Map$Entry)) {
          tmp_0 = this.y6(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap$InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForObject(LinkedHashMap$EmptyHolder, 'EmptyHolder');
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap$LinkedHashMap_init_$Create$, HashMap, [KtMap]);
  initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet$LinkedHashSet_init_$Create$, HashSet, [KtSet, Collection, MutableIterable]);
  initMetadataForClass(BaseOutput, 'BaseOutput');
  initMetadataForClass(NodeJsOutput, 'NodeJsOutput', VOID, BaseOutput);
  initMetadataForClass(BufferedOutput, 'BufferedOutput', BufferedOutput, BaseOutput);
  initMetadataForClass(BufferedOutputToConsoleLog, 'BufferedOutputToConsoleLog', BufferedOutputToConsoleLog, BufferedOutput);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForInterface(KClass, 'KClass');
  initMetadataForClass(KClassImpl, 'KClassImpl', VOID, VOID, [KClass]);
  initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
  initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
  initMetadataForClass(SimpleKClassImpl, 'SimpleKClassImpl', VOID, KClassImpl);
  initMetadataForObject(PrimitiveClasses, 'PrimitiveClasses');
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder$StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForCompanion(Regex$Companion);
  initMetadataForClass(Regex, 'Regex');
  initMetadataForClass(RegexOption, 'RegexOption', VOID, Enum);
  initMetadataForClass(MatchGroup, 'MatchGroup');
  initMetadataForInterface(MatchNamedGroupCollection, 'MatchNamedGroupCollection', VOID, VOID, [Collection]);
  initMetadataForClass(findNext$1$groups$1, VOID, VOID, AbstractCollection, [MatchNamedGroupCollection]);
  initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
  initMetadataForClass(findNext$1$groupValues$1, VOID, VOID, AbstractList);
  initMetadataForClass(findNext$1);
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(AbstractList$SubList, 'SubList', VOID, AbstractList, [RandomAccess]);
  initMetadataForClass(AbstractList$IteratorImpl, 'IteratorImpl');
  initMetadataForClass(AbstractList$ListIteratorImpl, 'ListIteratorImpl', VOID, AbstractList$IteratorImpl);
  initMetadataForCompanion(AbstractList$Companion);
  initMetadataForClass(AbstractMap$keys$1$iterator$1);
  initMetadataForClass(AbstractMap$values$1$iterator$1);
  initMetadataForCompanion(AbstractMap$Companion);
  initMetadataForClass(AbstractSet, 'AbstractSet', VOID, AbstractCollection, [KtSet]);
  initMetadataForClass(AbstractMap$keys$1, VOID, VOID, AbstractSet);
  initMetadataForClass(AbstractMap$values$1, VOID, VOID, AbstractCollection);
  initMetadataForCompanion(AbstractSet$Companion);
  initMetadataForCompanion(ArrayDeque$Companion);
  initMetadataForClass(ArrayDeque, 'ArrayDeque', ArrayDeque$ArrayDeque_init_$Create$, AbstractMutableList);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForClass(TransformingSequence$iterator$1);
  initMetadataForClass(TransformingSequence, 'TransformingSequence');
  initMetadataForClass(FilteringSequence$iterator$1);
  initMetadataForClass(FilteringSequence, 'FilteringSequence');
  initMetadataForClass(GeneratorSequence$iterator$1);
  initMetadataForClass(GeneratorSequence, 'GeneratorSequence');
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForCompanion(IntRange$Companion);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(IntProgression$Companion);
  initMetadataForObject(LinesIterator$State, 'State');
  initMetadataForClass(LinesIterator, 'LinesIterator');
  initMetadataForClass(DelimitedRangesSequence$iterator$1);
  initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
  initMetadataForClass(lineSequence$$inlined$Sequence$1);
  initMetadataForClass(Pair, 'Pair');
  initMetadataForClass(Triple, 'Triple');
  initMetadataForCompanion(UShort$Companion);
  initMetadataForClass(UShort, 'UShort', VOID, VOID, [Comparable]);
  initMetadataForCompanion(Arg$Literal$Companion);
  initMetadataForClass(Arg, 'Arg');
  initMetadataForClass(Arg$CalcNumber, 'CalcNumber', VOID, Arg);
  initMetadataForClass(Arg$UnitNum, 'UnitNum', VOID, Arg$CalcNumber);
  initMetadataForClass(Arg$UnitNum$Normal, 'Normal', VOID, Arg$UnitNum);
  initMetadataForClass(Arg$UnitNum$Calc, 'Calc', VOID, Arg$UnitNum);
  initMetadataForClass(Arg$UnitNum$Function, 'Function', VOID, Arg$UnitNum);
  initMetadataForObject(Arg$UnitNum$Auto, 'Auto', VOID, Arg$UnitNum);
  initMetadataForCompanion(Arg$UnitNum$Companion);
  initMetadataForCompanion(Arg$Property$Companion);
  initMetadataForCompanion(Arg$Function$Companion);
  initMetadataForClass(Arg$Literal, 'Literal', VOID, Arg);
  initMetadataForClass(Arg$FancyNumber, 'FancyNumber', VOID, Arg);
  initMetadataForClass(Arg$Hex, 'Hex', VOID, Arg$FancyNumber);
  initMetadataForClass(Arg$Float, 'Float', VOID, Arg$FancyNumber);
  initMetadataForClass(Arg$RawNumber, 'RawNumber', VOID, Arg$CalcNumber);
  initMetadataForClass(Arg$Property, 'Property', VOID, Arg);
  initMetadataForClass(Arg$NamedArg, 'NamedArg', VOID, Arg);
  function asCodeBlocks$default(indentLevel, $super) {
    indentLevel = indentLevel === VOID ? 0 : indentLevel;
    return $super === VOID ? this.we(indentLevel) : $super.we.call(this, indentLevel);
  }
  initMetadataForInterface(CssParseResult, 'CssParseResult');
  initMetadataForClass(Arg$Function, 'Function', VOID, Arg, [CssParseResult]);
  initMetadataForClass(Arg$ExtensionCall, 'ExtensionCall', VOID, Arg);
  initMetadataForCompanion(Arg$Companion);
  initMetadataForClass(CodeElement, 'CodeElement', VOID, Enum);
  initMetadataForClass(CodeBlock, 'CodeBlock');
  initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(ParsedStyleBlock, 'ParsedStyleBlock', VOID, VOID, [CssParseResult]);
  initMetadataForClass(ParsedKeyframes, 'ParsedKeyframes', VOID, VOID, [CssParseResult]);
  initMetadataForClass(ParsedCssStyles, 'ParsedCssStyles', VOID, VOID, [CssParseResult]);
  initMetadataForClass(ParsedBlocks, 'ParsedBlocks', VOID, VOID, [CssParseResult]);
  initMetadataForClass(ParsedCssStyle, 'ParsedCssStyle');
  initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(ParseState, 'ParseState', ParseState);
  initMetadataForClass(StyleModifier, 'StyleModifier');
  initMetadataForClass(StyleModifier$Normal, 'Normal', VOID, StyleModifier);
  initMetadataForClass(StyleModifier$Inline, 'Inline', VOID, StyleModifier$Normal);
  initMetadataForClass(StyleModifier$Global, 'Global', VOID, StyleModifier$Normal);
  initMetadataForClass(StyleModifier$Local, 'Local', VOID, StyleModifier$Normal);
  initMetadataForClass(StyleModifier$Composite, 'Composite', VOID, StyleModifier);
  initMetadataForClass(ShorthandProperty, 'ShorthandProperty');
  initMetadataForClass(Loss, 'Loss');
  initMetadataForClass(sam$kotlin_Comparator$0_3, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  //endregion
  function CharSequence() {
  }
  function Comparable() {
  }
  function Number_0() {
  }
  function UnsupportedOperationException$UnsupportedOperationException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException$UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException$UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException$UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException$UnsupportedOperationException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException$UnsupportedOperationException_init_$Create$_0(message) {
    var tmp = UnsupportedOperationException$UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException$UnsupportedOperationException_init_$Create$_0);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function IllegalArgumentException$IllegalArgumentException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException$IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException$IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException$IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException$IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException$IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException$IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException$IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function NoSuchElementException$NoSuchElementException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException$NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException$NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException$NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException$NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException$NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException$NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException$NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function IllegalStateException$IllegalStateException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException$IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException$IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException$IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException$IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException$IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException$IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException$IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function RuntimeException$RuntimeException_init_$Init$($this) {
    Exception$Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException$RuntimeException_init_$Create$() {
    var tmp = RuntimeException$RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException$RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException$RuntimeException_init_$Init$_0(message, $this) {
    Exception$Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException$RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException$RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException$RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function Exception$Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception$Exception_init_$Create$() {
    var tmp = Exception$Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception$Exception_init_$Create$);
    return tmp;
  }
  function Exception$Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function ConcurrentModificationException$ConcurrentModificationException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException$ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException$ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException$ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException$ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException$ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException$ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException$ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function ArithmeticException$ArithmeticException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException$ArithmeticException_init_$Create$() {
    var tmp = ArithmeticException$ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException$ArithmeticException_init_$Create$);
    return tmp;
  }
  function ArithmeticException$ArithmeticException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException$ArithmeticException_init_$Create$_0(message) {
    var tmp = ArithmeticException$ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException$ArithmeticException_init_$Create$_0);
    return tmp;
  }
  function ArithmeticException() {
    captureStack(this, ArithmeticException);
  }
  function NumberFormatException$NumberFormatException_init_$Init$($this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$($this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException$NumberFormatException_init_$Create$() {
    var tmp = NumberFormatException$NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException$NumberFormatException_init_$Create$);
    return tmp;
  }
  function NumberFormatException$NumberFormatException_init_$Init$_0(message, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_0(message, $this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException$NumberFormatException_init_$Create$_0(message) {
    var tmp = NumberFormatException$NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException$NumberFormatException_init_$Create$_0);
    return tmp;
  }
  function NumberFormatException() {
    captureStack(this, NumberFormatException);
  }
  function Error$Error_init_$Init$($this) {
    extendThrowable($this);
    Error_0.call($this);
    return $this;
  }
  function Error$Error_init_$Create$() {
    var tmp = Error$Error_init_$Init$(objectCreate(protoOf(Error_0)));
    captureStack(tmp, Error$Error_init_$Create$);
    return tmp;
  }
  function Error$Error_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Error_0.call($this);
    return $this;
  }
  function Error$Error_init_$Init$_1(message, cause, $this) {
    extendThrowable($this, message, cause);
    Error_0.call($this);
    return $this;
  }
  function Error_0() {
    captureStack(this, Error_0);
  }
  function NoClassDefFoundError$NoClassDefFoundError_init_$Init$(message, $this) {
    Error$Error_init_$Init$_0(message, $this);
    NoClassDefFoundError.call($this);
    return $this;
  }
  function NoClassDefFoundError$NoClassDefFoundError_init_$Create$(message) {
    var tmp = NoClassDefFoundError$NoClassDefFoundError_init_$Init$(message, objectCreate(protoOf(NoClassDefFoundError)));
    captureStack(tmp, NoClassDefFoundError$NoClassDefFoundError_init_$Create$);
    return tmp;
  }
  function NoClassDefFoundError() {
    captureStack(this, NoClassDefFoundError);
  }
  function ExceptionInInitializerError$ExceptionInInitializerError_init_$Init$(cause, $this) {
    Error$Error_init_$Init$_1(null, cause, $this);
    ExceptionInInitializerError.call($this);
    return $this;
  }
  function ExceptionInInitializerError$ExceptionInInitializerError_init_$Create$(cause) {
    var tmp = ExceptionInInitializerError$ExceptionInInitializerError_init_$Init$(cause, objectCreate(protoOf(ExceptionInInitializerError)));
    captureStack(tmp, ExceptionInInitializerError$ExceptionInInitializerError_init_$Create$);
    return tmp;
  }
  function ExceptionInInitializerError() {
    captureStack(this, ExceptionInInitializerError);
  }
  function NullPointerException$NullPointerException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException$NullPointerException_init_$Create$() {
    var tmp = NullPointerException$NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException$NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function ClassCastException$ClassCastException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException$ClassCastException_init_$Create$() {
    var tmp = ClassCastException$ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException$ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function staticInitializationFailure(reason, className) {
    if (reason instanceof Error_0)
      throw reason;
    else {
      if (reason == null) {
        var tmp;
        if (className == null) {
          tmp = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp = 'class ' + className;
        }
        var tmp2_elvis_lhs = tmp;
        var message = 'Could not initialize ' + (tmp2_elvis_lhs == null ? 'file' : tmp2_elvis_lhs);
        throw NoClassDefFoundError$NoClassDefFoundError_init_$Create$(message);
      } else {
        throw ExceptionInInitializerError$ExceptionInInitializerError_init_$Create$(reason);
      }
    }
  }
  function isLetter(_this__u8e3s4) {
    if ((Char$__init__impl__fq95zl(97) <= _this__u8e3s4 ? _this__u8e3s4 <= Char$__init__impl__fq95zl(122) : false) || (Char$__init__impl__fq95zl(65) <= _this__u8e3s4 ? _this__u8e3s4 <= Char$__init__impl__fq95zl(90) : false)) {
      return true;
    }
    if (Char$compareTo_impl_dm7mnv(_this__u8e3s4, Char$__init__impl__fq95zl(128)) < 0) {
      return false;
    }
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(_this__u8e3s4);
    return isLetterImpl(tmp$ret$0);
  }
  function isDigit(_this__u8e3s4) {
    if (Char$__init__impl__fq95zl(48) <= _this__u8e3s4 ? _this__u8e3s4 <= Char$__init__impl__fq95zl(57) : false) {
      return true;
    }
    if (Char$compareTo_impl_dm7mnv(_this__u8e3s4, Char$__init__impl__fq95zl(128)) < 0) {
      return false;
    }
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(_this__u8e3s4);
    return isDigitImpl(tmp$ret$0);
  }
  function isWhitespace(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(_this__u8e3s4);
    return isWhitespaceImpl(tmp$ret$0);
  }
  function isLetterImpl(code) {
    return !(getLetterType(code) === 0);
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder$StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.g(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.g(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.g(truncated);
    }
    buffer.g(postfix);
    return buffer;
  }
  function single(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        throw NoSuchElementException$NoSuchElementException_init_$Create$_0('Array is empty.');
      case 1:
        var tmp = _this__u8e3s4[0];
        break;
      default:
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Array has more than one element.');
    }
    return tmp;
  }
  function filterNotNull(_this__u8e3s4) {
    return filterNotNullTo(_this__u8e3s4, ArrayList$ArrayList_init_$Create$());
  }
  function toSet(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4[0]);
      default:
        return toCollection(_this__u8e3s4, LinkedHashSet$LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.length)));
    }
  }
  function filterNotNullTo(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (!(element == null)) {
        destination.h(element);
      }
    }
    return destination;
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.h(item);
    }
    return destination;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder$StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.g(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.i();
    $l$loop: while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.g(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.g(truncated);
    }
    buffer.g(postfix);
    return buffer;
  }
  function single_0(_this__u8e3s4) {
    switch (_this__u8e3s4.l()) {
      case 0:
        throw NoSuchElementException$NoSuchElementException_init_$Create$_0('List is empty.');
      case 1:
        var tmp = _this__u8e3s4.m(0);
        break;
      default:
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('List has more than one element.');
    }
    return tmp;
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (isInterface(_this__u8e3s4, Collection)) {
      if (n >= _this__u8e3s4.l())
        return toList(_this__u8e3s4);
      if (n === 1)
        return listOf(first(_this__u8e3s4));
    }
    var count = 0;
    var list = ArrayList$ArrayList_init_$Create$_0(n);
    var _iterator__ex2g4s = _this__u8e3s4.i();
    $l$loop: while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      list.h(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return optimizeReadOnlyList(list);
  }
  function drop(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return toList(_this__u8e3s4);
    var list;
    if (isInterface(_this__u8e3s4, Collection)) {
      var resultSize = _this__u8e3s4.l() - n | 0;
      if (resultSize <= 0)
        return emptyList();
      if (resultSize === 1)
        return listOf(last_0(_this__u8e3s4));
      list = ArrayList$ArrayList_init_$Create$_0(resultSize);
      if (isInterface(_this__u8e3s4, KtList)) {
        if (isInterface(_this__u8e3s4, RandomAccess)) {
          var inductionVariable = n;
          var last = _this__u8e3s4.l();
          if (inductionVariable < last)
            do {
              var index = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              list.h(_this__u8e3s4.m(index));
            }
             while (inductionVariable < last);
        } else {
          // Inline function 'kotlin.collections.iterator' call
          var _iterator__ex2g4s = _this__u8e3s4.q(n);
          while (_iterator__ex2g4s.j()) {
            var item = _iterator__ex2g4s.k();
            list.h(item);
          }
        }
        return list;
      }
    } else {
      list = ArrayList$ArrayList_init_$Create$();
    }
    var count = 0;
    var _iterator__ex2g4s_0 = _this__u8e3s4.i();
    while (_iterator__ex2g4s_0.j()) {
      var item_0 = _iterator__ex2g4s_0.k();
      if (count >= n)
        list.h(item_0);
      else {
        count = count + 1 | 0;
      }
    }
    return optimizeReadOnlyList(list);
  }
  function plus(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection)) {
      var result = ArrayList$ArrayList_init_$Create$_0(_this__u8e3s4.l() + elements.l() | 0);
      result.r(_this__u8e3s4);
      result.r(elements);
      return result;
    } else {
      var result_0 = ArrayList$ArrayList_init_$Create$_1(_this__u8e3s4);
      addAll(result_0, elements);
      return result_0;
    }
  }
  function plus_0(_this__u8e3s4, element) {
    var result = ArrayList$ArrayList_init_$Create$_0(_this__u8e3s4.l() + 1 | 0);
    result.r(_this__u8e3s4);
    result.h(element);
    return result;
  }
  function dropLast(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return take(_this__u8e3s4, coerceAtLeast(_this__u8e3s4.l() - n | 0, 0));
  }
  function lastOrNull(_this__u8e3s4) {
    return _this__u8e3s4.s() ? null : _this__u8e3s4.m(_this__u8e3s4.l() - 1 | 0);
  }
  function toMutableList(_this__u8e3s4) {
    return ArrayList$ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function singleOrNull(_this__u8e3s4) {
    return _this__u8e3s4.l() === 1 ? _this__u8e3s4.m(0) : null;
  }
  function sortedWith(_this__u8e3s4, comparator) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.l() <= 1)
        return toList(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      sortWith(this_0, comparator);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList_0(_this__u8e3s4);
    sortWith_0(this_1, comparator);
    return this_1;
  }
  function reversed(_this__u8e3s4) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.l() <= 1;
    } else {
      tmp = false;
    }
    if (tmp)
      return toList(_this__u8e3s4);
    var list = toMutableList_0(_this__u8e3s4);
    reverse(list);
    return list;
  }
  function first(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return first_0(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.i();
      if (!iterator.j())
        throw NoSuchElementException$NoSuchElementException_init_$Create$_0('Collection is empty.');
      return iterator.k();
    }
  }
  function last(_this__u8e3s4) {
    if (_this__u8e3s4.s())
      throw NoSuchElementException$NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.m(get_lastIndex_0(_this__u8e3s4));
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index < _this__u8e3s4.l() : false) ? _this__u8e3s4.m(index) : null;
  }
  function firstOrNull(_this__u8e3s4) {
    return _this__u8e3s4.s() ? null : _this__u8e3s4.m(0);
  }
  function firstOrNull_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList)) {
      if (_this__u8e3s4.s())
        return null;
      else
        return _this__u8e3s4.m(0);
    } else {
      var iterator = _this__u8e3s4.i();
      if (!iterator.j())
        return null;
      return iterator.k();
    }
  }
  function filterNotNull_0(_this__u8e3s4) {
    return filterNotNullTo_0(_this__u8e3s4, ArrayList$ArrayList_init_$Create$());
  }
  function toSet_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      switch (_this__u8e3s4.l()) {
        case 0:
          var tmp = emptySet();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.m(0);
          } else {
            tmp_0 = _this__u8e3s4.i().k();
          }

          tmp = setOf(tmp_0);
          break;
        default:
          tmp = toCollection_0(_this__u8e3s4, LinkedHashSet$LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.l())));
          break;
      }
      return tmp;
    }
    return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet$LinkedHashSet_init_$Create$()));
  }
  function first_0(_this__u8e3s4) {
    if (_this__u8e3s4.s())
      throw NoSuchElementException$NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.m(0);
  }
  function minus(_this__u8e3s4, elements) {
    var other = convertToListIfNotCollection(elements);
    if (other.s())
      return toList(_this__u8e3s4);
    // Inline function 'kotlin.collections.filterNot' call
    // Inline function 'kotlin.collections.filterNotTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = _this__u8e3s4.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (!other.t(element)) {
        destination.h(element);
      }
    }
    return destination;
  }
  function toList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      switch (_this__u8e3s4.l()) {
        case 0:
          var tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.m(0);
          } else {
            tmp_0 = _this__u8e3s4.i().k();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
  }
  function last_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return last(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.i();
      if (!iterator.j())
        throw NoSuchElementException$NoSuchElementException_init_$Create$_0('Collection is empty.');
      var last_0 = iterator.k();
      while (iterator.j())
        last_0 = iterator.k();
      return last_0;
    }
  }
  function toMutableList_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList(_this__u8e3s4);
    return toCollection_0(_this__u8e3s4, ArrayList$ArrayList_init_$Create$());
  }
  function filterNotNullTo_0(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (!(element == null)) {
        destination.h(element);
      }
    }
    return destination;
  }
  function toCollection_0(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      destination.h(item);
    }
    return destination;
  }
  function asSequence(_this__u8e3s4) {
    // Inline function 'kotlin.sequences.Sequence' call
    return new asSequence$$inlined$Sequence$1(_this__u8e3s4);
  }
  function asSequence$$inlined$Sequence$1($this_asSequence) {
    this.u_1 = $this_asSequence;
  }
  protoOf(asSequence$$inlined$Sequence$1).i = function () {
    return this.u_1.i();
  };
  function toList_0(_this__u8e3s4) {
    if (_this__u8e3s4.l() === 0)
      return emptyList();
    var iterator = _this__u8e3s4.v().i();
    if (!iterator.j())
      return emptyList();
    var first = iterator.k();
    if (!iterator.j()) {
      // Inline function 'kotlin.collections.toPair' call
      var tmp$ret$0 = new Pair(first.w(), first.x());
      return listOf(tmp$ret$0);
    }
    var result = ArrayList$ArrayList_init_$Create$_0(_this__u8e3s4.l());
    // Inline function 'kotlin.collections.toPair' call
    var tmp$ret$1 = new Pair(first.w(), first.x());
    result.h(tmp$ret$1);
    do {
      // Inline function 'kotlin.collections.toPair' call
      var this_0 = iterator.k();
      var tmp$ret$2 = new Pair(this_0.w(), this_0.x());
      result.h(tmp$ret$2);
    }
     while (iterator.j());
    return result;
  }
  function titlecaseImpl(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    if (uppercase.length > 1) {
      var tmp;
      if (_this__u8e3s4 === Char$__init__impl__fq95zl(329)) {
        tmp = uppercase;
      } else {
        var tmp0 = charCodeAt(uppercase, 0);
        // Inline function 'kotlin.text.lowercase' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.text.plus' call
        var other = substring(uppercase, 1).toLowerCase();
        tmp = toString(tmp0) + other;
      }
      return tmp;
    }
    return toString(titlecaseChar(_this__u8e3s4));
  }
  function until(_this__u8e3s4, to) {
    if (to <= -2147483648)
      return IntRange$Companion$getInstance().y_1;
    return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
  }
  function downTo(_this__u8e3s4, to) {
    return IntProgression$Companion$instance.z(_this__u8e3s4, to, -1);
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function toList_1(_this__u8e3s4) {
    var it = _this__u8e3s4.i();
    if (!it.j())
      return emptyList();
    var element = it.k();
    if (!it.j())
      return listOf(element);
    var dst = ArrayList$ArrayList_init_$Create$();
    dst.h(element);
    while (it.j()) {
      dst.h(it.k());
    }
    return dst;
  }
  function toSet_1(_this__u8e3s4) {
    var it = _this__u8e3s4.i();
    if (!it.j())
      return emptySet();
    var element = it.k();
    if (!it.j())
      return setOf(element);
    var dst = LinkedHashSet$LinkedHashSet_init_$Create$();
    dst.h(element);
    while (it.j()) {
      dst.h(it.k());
    }
    return dst;
  }
  function map(_this__u8e3s4, transform) {
    return new TransformingSequence(_this__u8e3s4, transform);
  }
  function filter(_this__u8e3s4, predicate) {
    return new FilteringSequence(_this__u8e3s4, true, predicate);
  }
  function asIterable(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
  }
  function asIterable$$inlined$Iterable$1($this_asIterable) {
    this.b1_1 = $this_asIterable;
  }
  protoOf(asIterable$$inlined$Iterable$1).i = function () {
    return this.b1_1.i();
  };
  function firstOrNull_1(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(_this__u8e3s4) === 0) {
      tmp = null;
    } else {
      tmp = charSequenceGet(_this__u8e3s4, 0);
    }
    return tmp;
  }
  function lastOrNull_0(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(_this__u8e3s4) === 0) {
      tmp = null;
    } else {
      tmp = charSequenceGet(_this__u8e3s4, charSequenceLength(_this__u8e3s4) - 1 | 0);
    }
    return tmp;
  }
  function single_1(_this__u8e3s4) {
    switch (charSequenceLength(_this__u8e3s4)) {
      case 0:
        throw NoSuchElementException$NoSuchElementException_init_$Create$_0('Char sequence is empty.');
      case 1:
        var tmp = charSequenceGet(_this__u8e3s4, 0);
        break;
      default:
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Char sequence has more than one element.');
    }
    return tmp;
  }
  function dropLast_0(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested character count ' + n + ' is less than zero.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return take_0(_this__u8e3s4, coerceAtLeast(_this__u8e3s4.length - n | 0, 0));
  }
  function last_1(_this__u8e3s4) {
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(_this__u8e3s4) === 0)
      throw NoSuchElementException$NoSuchElementException_init_$Create$_0('Char sequence is empty.');
    return charSequenceGet(_this__u8e3s4, get_lastIndex_1(_this__u8e3s4));
  }
  function drop_0(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested character count ' + n + ' is less than zero.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return substring(_this__u8e3s4, coerceAtMost(n, _this__u8e3s4.length));
  }
  function first_1(_this__u8e3s4) {
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(_this__u8e3s4) === 0)
      throw NoSuchElementException$NoSuchElementException_init_$Create$_0('Char sequence is empty.');
    return charSequenceGet(_this__u8e3s4, 0);
  }
  function toList_2(_this__u8e3s4) {
    switch (charSequenceLength(_this__u8e3s4)) {
      case 0:
        return emptyList();
      case 1:
        return listOf(new Char(charSequenceGet(_this__u8e3s4, 0)));
      default:
        return toMutableList_1(_this__u8e3s4);
    }
  }
  function take_0(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested character count ' + n + ' is less than zero.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return substring_0(_this__u8e3s4, 0, coerceAtMost(n, _this__u8e3s4.length));
  }
  function toMutableList_1(_this__u8e3s4) {
    return toCollection_1(_this__u8e3s4, ArrayList$ArrayList_init_$Create$_0(charSequenceLength(_this__u8e3s4)));
  }
  function toCollection_1(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(_this__u8e3s4)) {
      var item = charSequenceGet(_this__u8e3s4, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      destination.h(new Char(item));
    }
    return destination;
  }
  var Char$Companion$instance;
  function Char$Companion$getInstance() {
    Char$static_init();
    return Char$Companion$instance;
  }
  var Char$static_init_state;
  function Char$static_init() {
    var state = Char$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Char);
    }
    Char$static_init_state = 0;
    try {
      if (Char$Companion$instance == null)
        new Char$Companion();
    } catch ($p) {
      var reason = $p;
      Char$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Char$__init__impl__fq95zl(value) {
    Char$static_init();
    return value;
  }
  function Char$_get_value__jhhj6a($this) {
    return $this;
  }
  function Char$__init__impl__fq95zl_0(code) {
    Char$static_init();
    // Inline function 'kotlin.UShort.toInt' call
    var tmp$ret$0 = UShort$__get_data__impl__lsr6bz(code) & 65535;
    return Char$__init__impl__fq95zl(tmp$ret$0);
  }
  function Char$compareTo_impl_dm7mnv($this, other) {
    return Char$_get_value__jhhj6a($this) - Char$_get_value__jhhj6a(other) | 0;
  }
  function Char$compareTo_impl_dm7mnv_0($this, other) {
    var tmp = ensureNotNull(other);
    return Char$compareTo_impl_dm7mnv($this.c1_1, tmp instanceof Char ? tmp.c1_1 : THROW_CCE());
  }
  function Char$minus_impl_uffpsb($this, other) {
    return Char$_get_value__jhhj6a($this) - Char$_get_value__jhhj6a(other) | 0;
  }
  function Char$toInt_impl_972ymf($this) {
    return Char$_get_value__jhhj6a($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(Char$_get_value__jhhj6a($this));
  }
  function Char$equals_impl_ep056o($this, other) {
    if (!(other instanceof Char))
      return false;
    return Char$_get_value__jhhj6a($this) === Char$_get_value__jhhj6a(other.c1_1);
  }
  function Char$hashCode_impl_sv5zx8($this) {
    return Char$_get_value__jhhj6a($this);
  }
  function Char$Companion() {
    Char$Companion$instance = this;
    this.d1_1 = Char$__init__impl__fq95zl(0);
    this.e1_1 = Char$__init__impl__fq95zl(65535);
    this.f1_1 = Char$__init__impl__fq95zl(55296);
    this.g1_1 = Char$__init__impl__fq95zl(56319);
    this.h1_1 = Char$__init__impl__fq95zl(56320);
    this.i1_1 = Char$__init__impl__fq95zl(57343);
    this.j1_1 = Char$__init__impl__fq95zl(55296);
    this.k1_1 = Char$__init__impl__fq95zl(57343);
    this.l1_1 = 2;
    this.m1_1 = 16;
  }
  function Char(value) {
    Char$Companion$getInstance();
    this.c1_1 = value;
  }
  protoOf(Char).n1 = function (other) {
    return Char$compareTo_impl_dm7mnv(this.c1_1, other);
  };
  protoOf(Char).d = function (other) {
    return Char$compareTo_impl_dm7mnv_0(this, other);
  };
  protoOf(Char).toString = function () {
    return toString(this.c1_1);
  };
  protoOf(Char).equals = function (other) {
    return Char$equals_impl_ep056o(this.c1_1, other);
  };
  protoOf(Char).hashCode = function () {
    return Char$hashCode_impl_sv5zx8(this.c1_1);
  };
  function Collection() {
  }
  function KtSet() {
  }
  function KtList() {
  }
  function Map$Entry() {
  }
  function KtMap() {
  }
  function MutableIterable() {
  }
  var Enum$Companion$instance;
  function Enum$Companion() {
  }
  function Enum(name, ordinal) {
    this.w1_1 = name;
    this.x1_1 = ordinal;
  }
  protoOf(Enum).y1 = function (other) {
    return compareTo(this.x1_1, other.x1_1);
  };
  protoOf(Enum).d = function (other) {
    var tmp = ensureNotNull(other);
    return this.y1(tmp instanceof Enum ? tmp : THROW_CCE());
  };
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.w1_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  var Long$Companion$instance;
  function Long$Companion$getInstance() {
    Long$static_init();
    return Long$Companion$instance;
  }
  var Long$static_init_state;
  function Long$static_init() {
    var state = Long$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Long);
    }
    Long$static_init_state = 0;
    try {
      if (Long$Companion$instance == null)
        new Long$Companion();
    } catch ($p) {
      var reason = $p;
      Long$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Long$Companion() {
    Long$Companion$instance = this;
    this.z1_1 = new Long(0, -2147483648);
    this.a2_1 = new Long(-1, 2147483647);
    this.b2_1 = 8;
    this.c2_1 = 64;
  }
  function Long(low, high) {
    Long$Companion$getInstance();
    Long$static_init();
    Number_0.call(this);
    this.d2_1 = low;
    this.e2_1 = high;
  }
  protoOf(Long).f2 = function (other) {
    return compare(this, other);
  };
  protoOf(Long).d = function (other) {
    var tmp = ensureNotNull(other);
    return this.f2(tmp instanceof Long ? tmp : THROW_CCE());
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode(this);
  };
  protoOf(Long).valueOf = function () {
    return toNumber(this);
  };
  function FunctionAdapter() {
  }
  function charArrayOf(arr) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(arr);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    var value = isNaN_0(obj) ? NaN : obj;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((value | 0) === value) {
      return numberToInt(value);
    }
    get_bufFloat64()[0] = value;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    var state = properties_initialized_bitUtils_kt_i2bo3e;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_bitUtils_kt_i2bo3e = 0;
    try {
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    } catch ($p) {
      var reason = $p;
      properties_initialized_bitUtils_kt_i2bo3e = 2;
      staticInitializationFailure(reason);
    }
  }
  var ToStringTable;
  function compare(_this__u8e3s4, other) {
    if (_this__u8e3s4.e2_1 === other.e2_1) {
      return uintCompare(_this__u8e3s4.d2_1, other.d2_1);
    } else {
      return _this__u8e3s4.e2_1 < other.e2_1 ? -1 : 1;
    }
  }
  function convertToInt(_this__u8e3s4) {
    return _this__u8e3s4.d2_1;
  }
  function toNumber(_this__u8e3s4) {
    // Inline function 'kotlin.uintToDouble' call
    return _this__u8e3s4.e2_1 * 4.294967296E9 + (_this__u8e3s4.d2_1 >>> 0);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    var low = _this__u8e3s4.d2_1;
    var high = _this__u8e3s4.e2_1;
    if (low >> 31 === high) {
      // Inline function 'kotlin.js.internal.boxedLong.jsToString' call
      return low.toString(radix);
    } else if (((high ^ high >> 10) & -2097152) === 0) {
      // Inline function 'kotlin.js.internal.boxedLong.jsToString' call
      return toNumber(_this__u8e3s4).toString(radix);
    } else {
      if (high >= 0) {
        return ulongToStringLarge(_this__u8e3s4, radix);
      } else {
        return '-' + ulongToStringLarge(negate(_this__u8e3s4), radix);
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.internal.boxedLong.bothZero' call
    return (_this__u8e3s4.e2_1 ^ other.e2_1 | _this__u8e3s4.d2_1 ^ other.d2_1) === 0;
  }
  function hashCode(l) {
    return l.d2_1 ^ l.e2_1;
  }
  function ToStringTableEntry(w, d, mHat, paddingZeros) {
    this.h2_1 = w;
    this.i2_1 = d;
    this.j2_1 = mHat;
    this.k2_1 = paddingZeros;
  }
  function makeToStringTable() {
    // Inline function 'kotlin.arrayOfNulls' call
    var r = Array(37);
    var inductionVariable = 2;
    if (inductionVariable <= 36)
      do {
        var base = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var barrier = 1073741824 / base | 0;
        var d = base;
        var w = 1;
        var paddingZeros = '0';
        while (d <= barrier) {
          d = imul(d, base);
          w = w + 1 | 0;
          paddingZeros = paddingZeros + '0';
        }
        var mHat = 1.0 / d + 2.6469779601696886E-23;
        r[base] = new ToStringTableEntry(w, d, mHat, paddingZeros);
      }
       while (inductionVariable <= 36);
    return r;
  }
  function ulongToStringLarge(value, base) {
    var entry = ensureNotNull(ToStringTable[base]);
    var d = entry.i2_1;
    var aHat = ulongToDouble(value);
    // Inline function 'kotlin.math.floor' call
    var x = aHat * entry.j2_1;
    var qHat = Math.floor(x);
    var tmp = convertToInt(value);
    // Inline function 'kotlin.js.internal.boxedLong.jsToInt32' call
    var tmp$ret$1 = qHat | 0;
    var rHat = tmp - imul(d, tmp$ret$1) | 0;
    if (rHat < 0) {
      qHat = qHat - 1.0;
      rHat = rHat + d | 0;
    }
    // Inline function 'kotlin.js.internal.boxedLong.jsToString' call
    var qStr = qHat.toString(base);
    // Inline function 'kotlin.js.internal.boxedLong.jsToString' call
    var rStr = rHat.toString(base);
    return qStr + substring(entry.k2_1, rStr.length) + rStr;
  }
  function negate(_this__u8e3s4) {
    var rlow = -_this__u8e3s4.d2_1 | 0;
    // Inline function 'kotlin.js.internal.boxedLong.boolToInt' call
    var rhigh = (-_this__u8e3s4.e2_1 | 0) - (!(rlow === 0) | 0) | 0;
    return new Long(rlow, rhigh);
  }
  function ulongToDouble(value) {
    var tmp0 = convertToInt(value);
    // Inline function 'kotlin.js.internal.boxedLong.toUnsignedNumber' call
    // Inline function 'kotlin.uintToDouble' call
    // Inline function 'kotlin.uintToDouble' call
    return (convertToInt(shiftRightUnsigned(value, 32)) >>> 0) * 4.294967296E9 + (tmp0 >>> 0);
  }
  function shiftRightUnsigned(_this__u8e3s4, numBits) {
    if ((numBits & 32) === 0) {
      return new Long(_this__u8e3s4.d2_1 >>> numBits | 0 | _this__u8e3s4.e2_1 << 1 << (31 - numBits | 0), _this__u8e3s4.e2_1 >>> numBits | 0);
    } else {
      return new Long(_this__u8e3s4.e2_1 >>> numBits | 0, 0);
    }
  }
  function isLongArray(a) {
    return isJsArray(a) && a.$type$ === 'LongArray';
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      tmp = charCodeAt(a, index);
    } else {
      tmp = a.b(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charCodeAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.charCodeAt(index);
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function charSequenceSubSequence(a, startIndex, endIndex) {
    var tmp;
    if (isString(a)) {
      tmp = substring_0(a, startIndex, endIndex);
    } else {
      tmp = a.c(startIndex, endIndex);
    }
    return tmp;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function contentEqualsInternal(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    // Inline function 'kotlin.js.asDynamic' call
    var b = other;
    if (a === b)
      return true;
    if (a == null || b == null || !isArrayish(b) || a.length != b.length)
      return false;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals(a[i], b[i])) {
          return false;
        }
      }
       while (inductionVariable < last);
    return true;
  }
  function contentHashCodeInternal(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    if (a == null)
      return 0;
    var result = 1;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        result = imul(result, 31) + hashCode_0(a[i]) | 0;
      }
       while (inductionVariable < last);
    return result;
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function compareTo(a, b) {
    switch (typeof a) {
      case 'number':
        var tmp;
        if (typeof b === 'number') {
          tmp = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp = doubleCompareTo(a, toNumber(b));
          } else {
            tmp = primitiveCompareTo(a, b);
          }
        }

        var tmp_0 = tmp;
        break;
      case 'string':
      case 'boolean':
      case 'bigint':
        tmp_0 = primitiveCompareTo(a, b);
        break;
      default:
        tmp_0 = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp_0;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.d(b);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = 1 / obj1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    if (isCallableReference(obj1) && isCallableReference(obj2)) {
      if (obj1 === obj2)
        return true;
      if (obj1.$id != obj2.$id)
        return false;
      if (obj1.$flags != obj2.$flags)
        return false;
      if (obj1.$arity != obj2.$arity)
        return false;
      if (obj1.$bound == null && obj2.$bound == null)
        return true;
      if (obj1.$bound === obj2.$bound)
        return true;
      if (!isJsArray(obj1.$bound) || !isJsArray(obj2.$bound))
        return false;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound1 = obj1.$bound;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound2 = obj2.$bound;
      return contentEqualsInternal(bound1, bound2);
    }
    return obj1 === obj2;
  }
  function hashCode_0(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    switch (typeOf) {
      case 'object':
        var tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = isCallableReference(obj) ? getCallableReferenceHashCode(obj) : getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getCallableReferenceHashCode(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    var hash = obj.$flags;
    hash = imul(31, hash) + hashCode_0(obj.$id) | 0;
    var tmp = imul(31, hash);
    var tmp0_elvis_lhs = obj.$arity;
    // Inline function 'kotlin.js.unsafeCast' call
    hash = tmp + (tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs) | 0;
    var bound = obj.$bound;
    if (bound != null && isJsArray(bound)) {
      // Inline function 'kotlin.js.unsafeCast' call
      var boundArray = bound;
      hash = imul(31, hash) + contentHashCodeInternal(boundArray) | 0;
    }
    return hash;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shift32 = BigInt(32);
    var shift64 = BigInt(64);
    var mask = BigInt(4.294967295E9);
    var bigintZero = BigInt(0);
    var hashCode = 0;
    var bigNumber = value;
    var endValue = value < bigintZero ? BigInt(-1) : bigintZero;
    while (!(bigNumber === endValue)) {
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var this_0 = bigNumber & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var low = Number(this_0);
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var this_1 = bigNumber >> shift32 & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var high = Number(this_1);
      hashCode = hashCode ^ low ^ high;
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bigNumber = bigNumber >> shift64;
    }
    return hashCode;
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function boxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException$IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function unboxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException$IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function defineMessage(message, cause) {
    var tmp;
    if (isUndefined(message)) {
      var tmp_0;
      if (isUndefined(cause)) {
        tmp_0 = message;
      } else {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      tmp = message == null ? VOID : message;
    }
    return tmp;
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function extendThrowable(this_, message, cause) {
    defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
    defineFieldOnInstance(this_, 'cause', cause);
    defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
  }
  function defineFieldOnInstance(this_, name, value) {
    Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
  }
  function THROW_NPE() {
    throw NullPointerException$NullPointerException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException$ClassCastException_init_$Create$();
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function jsGenerateInterfaceSymbol() {
    return generateInterfaceSymbolById();
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    var prototype = ctor.prototype;
    if (!(interfaces == null)) {
      var inductionVariable = 0;
      var last = interfaces.length;
      while (inductionVariable < last) {
        var i = interfaces[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        Object.assign(prototype, i.prototype);
        prototype[i.Symbol] = true;
      }
    }
    if (kind === 'interface') {
      ctor.Symbol = generateInterfaceSymbolById();
    }
  }
  function generateInterfaceSymbolById() {
    return '#__interface_' + generateInterfaceId();
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity);
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = convertToInt(a);
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function numberToDouble(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Number(a);
  }
  function toShort(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 16 >> 16;
  }
  function numberToChar(a) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = numberToInt(a);
    var tmp$ret$0 = UShort$__init__impl__7pn4oy(toShort(this_0));
    return Char$__init__impl__fq95zl_0(tmp$ret$0);
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function staticInitializationFailureWithClassName(ctor) {
    var tmp1_safe_receiver = ctor == null ? null : ctor.$metadata$;
    staticInitializationFailure(null, tmp1_safe_receiver == null ? null : tmp1_safe_receiver.simpleName);
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isCallableReference(value) {
    return typeof value === 'function' && value.$flags != null && value.$arity != null;
  }
  function isInterface(obj, iface) {
    return obj[iface.Symbol] === true;
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isNumber(a) {
    var tmp;
    if (typeof a === 'number') {
      tmp = true;
    } else {
      tmp = a instanceof Long;
    }
    return tmp;
  }
  function isComparable(value) {
    var type = typeof value;
    return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function isBooleanArray(a) {
    return isJsArray(a) && a.$type$ === 'BooleanArray';
  }
  function isByteArray(a) {
    // Inline function 'kotlin.js.jsInstanceOf' call
    return a instanceof Int8Array;
  }
  function isShortArray(a) {
    // Inline function 'kotlin.js.jsInstanceOf' call
    return a instanceof Int16Array;
  }
  function isCharArray(a) {
    var tmp;
    // Inline function 'kotlin.js.jsInstanceOf' call
    if (a instanceof Uint16Array) {
      tmp = a.$type$ === 'CharArray';
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isIntArray(a) {
    // Inline function 'kotlin.js.jsInstanceOf' call
    return a instanceof Int32Array;
  }
  function isFloatArray(a) {
    // Inline function 'kotlin.js.jsInstanceOf' call
    return a instanceof Float32Array;
  }
  function isDoubleArray(a) {
    // Inline function 'kotlin.js.jsInstanceOf' call
    return a instanceof Float64Array;
  }
  var VOID;
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function sortWith(_this__u8e3s4, comparator) {
    if (_this__u8e3s4.length > 1) {
      sortArrayWith(_this__u8e3s4, comparator);
    }
  }
  function fill(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    AbstractList$Companion$instance.m2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function decodeVarLenBase64(base64, fromBase64, resultLength) {
    var result = new Int32Array(resultLength);
    var index = 0;
    var int = 0;
    var shift = 0;
    var inductionVariable = 0;
    var last = base64.length;
    while (inductionVariable < last) {
      var char = charCodeAt(base64, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.code' call
      var sixBit = fromBase64[Char$toInt_impl_972ymf(char)];
      int = int | (sixBit & 31) << shift;
      if (sixBit < 32) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = int;
        int = 0;
        shift = 0;
      } else {
        shift = shift + 5 | 0;
      }
    }
    return result;
  }
  function reverse(_this__u8e3s4) {
    var midPoint = (_this__u8e3s4.l() / 2 | 0) - 1 | 0;
    if (midPoint < 0)
      return Unit$instance;
    var reverseIndex = get_lastIndex_0(_this__u8e3s4);
    var inductionVariable = 0;
    if (inductionVariable <= midPoint)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = _this__u8e3s4.m(index);
        _this__u8e3s4.n2(index, _this__u8e3s4.m(reverseIndex));
        _this__u8e3s4.n2(reverseIndex, tmp);
        reverseIndex = reverseIndex - 1 | 0;
      }
       while (!(index === midPoint));
  }
  function isDigitImpl(code) {
    return digitToIntImpl(code) >= 0;
  }
  function digitToIntImpl(code) {
    var index = binarySearchRange(Digit$getInstance().o2_1, code);
    var diff = code - Digit$getInstance().o2_1[index] | 0;
    return diff < 10 ? diff : -1;
  }
  function binarySearchRange(array, needle) {
    var bottom = 0;
    var top = array.length - 1 | 0;
    var middle = -1;
    var value = 0;
    while (bottom <= top) {
      middle = (bottom + top | 0) / 2 | 0;
      value = array[middle];
      if (needle > value)
        bottom = middle + 1 | 0;
      else if (needle === value)
        return middle;
      else
        top = middle - 1 | 0;
    }
    return middle - (needle < value ? 1 : 0) | 0;
  }
  var Digit$instance;
  function Digit$getInstance() {
    if (Digit$instance == null)
      new Digit();
    return Digit$instance;
  }
  function Digit() {
    Digit$instance = this;
    // Inline function 'kotlin.intArrayOf' call
    this.o2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296, 66720, 68912, 69734, 69872, 69942, 70096, 70384, 70736, 70864, 71248, 71360, 71472, 71904, 72016, 72784, 73040, 73120, 92768, 93008, 120782, 120792, 120802, 120812, 120822, 123200, 123632, 125264, 130032]);
  }
  function getLetterType(code) {
    var index = binarySearchRange(Letter$getInstance().p2_1, code);
    var rangeStart = Letter$getInstance().p2_1[index];
    var rangeEnd = (rangeStart + Letter$getInstance().q2_1[index] | 0) - 1 | 0;
    var letterCode = Letter$getInstance().r2_1[index];
    if (code > rangeEnd) {
      return 0;
    }
    var lastTwoBits = letterCode & 3;
    if (lastTwoBits === 0) {
      var shift = 2;
      var threshold = rangeStart;
      var inductionVariable = 0;
      if (inductionVariable <= 1)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          threshold = threshold + (letterCode >> shift & 127) | 0;
          if (threshold > code) {
            return 3;
          }
          shift = shift + 7 | 0;
          threshold = threshold + (letterCode >> shift & 127) | 0;
          if (threshold > code) {
            return 0;
          }
          shift = shift + 7 | 0;
        }
         while (inductionVariable <= 1);
      return 3;
    }
    if (letterCode <= 7) {
      return lastTwoBits;
    }
    var distance = code - rangeStart | 0;
    var shift_0 = letterCode <= 31 ? distance % 2 | 0 : distance;
    return letterCode >> imul(2, shift_0) & 3;
  }
  var Letter$instance;
  function Letter$getInstance() {
    if (Letter$instance == null)
      new Letter();
    return Letter$instance;
  }
  function Letter() {
    Letter$instance = this;
    var toBase64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    var fromBase64 = new Int32Array(128);
    var inductionVariable = 0;
    var last = charSequenceLength(toBase64) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charCodeAt(toBase64, i);
        fromBase64[Char$toInt_impl_972ymf(this_0)] = i;
      }
       while (inductionVariable <= last);
    var rangeStartDiff = 'hCgBpCQGYHZH5BRpBPPPPPPRMP5BPPlCPP6BkEPPPPcPXPzBvBrB3BOiDoBHwD+E3DauCnFmBmB2D6E1BlBTiBmBlBP5BhBiBrBvBjBqBnBPRtBiCmCtBlB0BmB5BiB7BmBgEmChBZgCoEoGVpBSfRhBPqKQ2BwBYoFgB4CJuTiEvBuCuDrF5DgEgFlJ1DgFmBQtBsBRGsB+BPiBlD1EIjDPRPPPQPPPPPGQSQS/DxENVNU+B9zCwBwBPPCkDPNnBPqDYY1R8B7FkFgTgwGgwUwmBgKwBuBScmEP/BPPPPPPrBP8B7F1B/ErBqC6B7BiBmBfQsBUwCw/KwqIwLwETPcPjQgJxFgBlBsD7ByBhStFzCgEoBoBgDoBoBgIgKgG3BpB0EsEwEwCpD3EgJgCgCgMnF5FwH3D8B5CkFP2DlBTjGgEgIkG8FgIgFgB/BWsBgFqBxCkNyD5E8C5LwGwmBg8CggFggJgSgIgYgBgFgHghGgoBg4IwKw1CwEw7FaaaISaVPPQLaVPQaSIaaaaaaaaaaaaeaaGaaGaaGaaGaTjqCgOgqBgIiBpB1lBkBQTQQSSgB1qEg4pBgiEgHw0FwqKggC';
    var diff = decodeVarLenBase64(rangeStartDiff, fromBase64, 363);
    var start = new Int32Array(diff.length);
    var inductionVariable_0 = 0;
    var last_0 = diff.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (i_0 === 0) {
          start[i_0] = diff[i_0];
        } else {
          start[i_0] = start[i_0 - 1 | 0] + diff[i_0] | 0;
        }
      }
       while (inductionVariable_0 <= last_0);
    this.p2_1 = start;
    var rangeLength = 'aaMBXHYH5BRpBPPPPPPRMP5BPPlCPPzBDOOPPcPXPzBvBjB3BOhDmBBpB7DoDYxB+EiBP1DoExBkBQhBekBPmBgBhBctBiBMWOOXhCsBpBkBUV3Ba4BkB0DlCgBXgBtD4FSdBfPhBPpKP0BvBXjEQ2CGsT8DhBtCqDpFvD1D3E0IrD2EkBJrBDOBsB+BPiBlB1EIjDPPPPPPPPPPPGPPMNLsBNPNPKCvBvBPPCkDPBmBPhDXXgD4B6FzEgDguG9vUtkB9JcuBSckEP/BPPPPPPBPf4FrBjEhBpC3B5BKaWPrBOwCk/KsCuLqDHPbPxPsFtEaaqD6BxB8FgFpCwCoBoBuCkBkBkD3JoB2BfzEmChEmBoDtEpHzBzBkB9E+EwG1DwB4CwCOwCkBQlBiDoCwF1DbsBgBgBVrBwEgBmC9EhC4E7CyBTqfkGvhBnS5RwHwCgBgBgF4gG2mBJ/IsNpEKaaaHSaVPPPLaVPPaPHaaaaaaaaaaaacZZGZZGZZGZZGZTPvCsBlGiBiBBjBPPOORRfR+2pB1hE+Gi0FxpH+Qr6E';
    this.q2_1 = decodeVarLenBase64(rangeLength, fromBase64, 363);
    var rangeCategory = 'GFjgggUHGGFFZZZmzpz5qB6s6020B60ptltB6smt2sB60mz22B1+vv+8BZZ5s2850BW5q1ymtB506smzBF3q1q1qB1q1q1+Bgii4wDTm74g3KiggxqM60q1q1Bq1o1q1BF1qlrqrBZ2q5wprBGFZWWZGHFsjiooLowgmOowjkwCkgoiIk7ligGogiioBkwkiYkzj2oNoi+sbkwj04DghhkQ8wgiYkgoioDsgnkwC4gikQ//v+85BkwvoIsgoyI4yguI0whiwEowri4CoghsJowgqYowgm4DkwgsY/nwnzPowhmYkg6wI8yggZswikwHgxgmIoxgqYkwgk4DkxgmIkgoioBsgssoBgzgyI8g9gL8g9kI0wgwJoxgkoC0wgioFkw/wI0w53iF4gioYowjmgBHGq1qkgwBF1q1q8qBHwghuIwghyKk0goQkwgoQk3goQHGFHkyg0pBgxj6IoinkxDswno7Ikwhz9Bo0gioB8z48Rwli0xN0mpjoX8w78pDwltoqKHFGGwwgsIHFH3q1q16BFHWFZ1q10q1B2qlwq1B1q10q1B2q1yq1B6q1gq1Biq1qhxBir1qp1Bqt1q1qB1g1q1+B//3q16B///q1qBH/qlqq9Bholqq9B1i00a1q10qD1op1HkwmigEigiy6Cptogq1Bixo1kDq7/j00B2qgoBWGFm1lz50B6s5q1+BGWhggzhwBFFhgk4//Bo2jigE8wguI8wguI8wgugUog1qoB4qjmIwwi2KgkYHHH4lBgiFWkgIWoghssMmz5smrBZ3q1y50B5sm7gzBtz1smzB5smz50BqzqtmzB5sgzqzBF2/9//5BowgoIwmnkzPkwgk4C8ys65BkgoqI0wgy6FghquZo2giY0ghiIsgh24B4ghsQ8QF/v1q1OFs0O8iCHHF1qggz/B8wg6Iznv+//B08QgohsjK0QGFk7hsQ4ghm4IozgmJ8hh8wI0zhi7LwygwwB4jhoiBGFHGFglEH4iF4ghiIowhiQ8yk+pQoglsxCgnjkgQwwgmI0zh65IwztszCsymkxbGFHoljkwTkgksxa8imq7SkjtoqHkgkmagmnooFkwxkJ8wgiI8xg04BghhkQ8wgkIkgpigD0mpogFgmqkI810ogJkw92qDHHGFghhiQowgw5DkgvxQkwgigHg1jioF41piwIkxgqqE4j4vI40qioGowggyDHkwnBHHHH8z49xEwwvqpBGFs5iiwQowgigHHHHswoogCs9i6YHGFGFFGF1qilowBi0q0q1B2qkq1qBFGF1qq0qwBq1q0q1BFq0q0qxBGFGFGFGFGFGFGFGFFGFFGFFGFFGF1qxq1sB0llugEHHGFHwwg2JkghiI/nzhg4Bz58nvOz5smvOwwguIwwgiIkyimIHHHHHHHH';
    this.r2_1 = decodeVarLenBase64(rangeCategory, fromBase64, 363);
  }
  function titlecaseCharImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var code = Char$toInt_impl_972ymf(_this__u8e3s4);
    if ((452 <= code ? code <= 460 : false) || (497 <= code ? code <= 499 : false)) {
      return numberToChar(imul(3, (code + 1 | 0) / 3 | 0));
    }
    if ((4304 <= code ? code <= 4346 : false) || (4349 <= code ? code <= 4351 : false)) {
      return _this__u8e3s4;
    }
    return uppercaseChar(_this__u8e3s4);
  }
  function isWhitespaceImpl(code) {
    return (9 <= code ? code <= 13 : false) || (28 <= code ? code <= 32 : false) || code === 160 || (code > 4096 && (code === 5760 || (8192 <= code ? code <= 8202 : false) || code === 8232 || code === 8233 || code === 8239 || code === 8287 || code === 12288));
  }
  function Comparator() {
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function isNaN_0(_this__u8e3s4) {
    return Number.isNaN(_this__u8e3s4);
  }
  var Unit$instance;
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  function uintCompare(v1, v2) {
    var tmp;
    if (v1 === v2) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.uintToDouble' call
      // Inline function 'kotlin.uintToDouble' call
      if (v1 >>> 0 < v2 >>> 0) {
        tmp = -1;
      } else {
        tmp = 1;
      }
    }
    return tmp;
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    AbstractList$Companion$instance.m2(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    AbstractList$Companion$instance.m2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function terminateCollectionToArray(collectionSize, array) {
    return array;
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function arrayOfNulls(reference, size) {
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(size);
  }
  function listOf(element) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [element];
    return new ArrayList(tmp$ret$0);
  }
  function setOf(element) {
    return hashSetOf([element]);
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function sortWith_0(_this__u8e3s4, comparator) {
    collectionsSort(_this__u8e3s4, comparator);
  }
  function collectionsSort(list, comparator) {
    if (list.l() <= 1)
      return Unit$instance;
    var array = copyToArray(list);
    sortArrayWith(array, comparator);
    var inductionVariable = 0;
    var last = array.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.n2(i, array[i]);
      }
       while (inductionVariable < last);
  }
  function mapOf(pair) {
    return hashMapOf([pair]);
  }
  function AbstractMutableCollection$AbstractMutableCollection$removeAll$lambda($elements) {
    return function (it) {
      return $elements.t(it);
    };
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).r = function (elements) {
    this.s2();
    var modified = false;
    var _iterator__ex2g4s = elements.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (this.h(element))
        modified = true;
    }
    return modified;
  };
  protoOf(AbstractMutableCollection).t2 = function (elements) {
    this.s2();
    var tmp = isInterface(this, MutableIterable) ? this : THROW_CCE();
    return removeAll_0(tmp, AbstractMutableCollection$AbstractMutableCollection$removeAll$lambda(elements));
  };
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).s2 = function () {
  };
  function AbstractMutableList$IteratorImpl($outer) {
    this.w2_1 = $outer;
    this.u2_1 = 0;
    this.v2_1 = -1;
  }
  protoOf(AbstractMutableList$IteratorImpl).j = function () {
    return this.u2_1 < this.w2_1.l();
  };
  protoOf(AbstractMutableList$IteratorImpl).k = function () {
    if (!this.j())
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.u2_1;
    this.u2_1 = _unary__edvuaz + 1 | 0;
    this.v2_1 = _unary__edvuaz;
    return this.w2_1.m(this.v2_1);
  };
  protoOf(AbstractMutableList$IteratorImpl).x2 = function () {
    // Inline function 'kotlin.check' call
    if (!!(this.v2_1 === -1)) {
      var message = 'Call next() or previous() before removing element from the iterator.';
      throw IllegalStateException$IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.w2_1.z2(this.v2_1);
    this.u2_1 = this.v2_1;
    this.v2_1 = -1;
  };
  function AbstractMutableList$ListIteratorImpl($outer, index) {
    this.d3_1 = $outer;
    AbstractMutableList$IteratorImpl.call(this, $outer);
    AbstractList$Companion$instance.e3(index, this.d3_1.l());
    this.u2_1 = index;
  }
  protoOf(AbstractMutableList$ListIteratorImpl).f3 = function () {
    return this.u2_1 > 0;
  };
  protoOf(AbstractMutableList$ListIteratorImpl).g3 = function () {
    if (!this.f3())
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    this.u2_1 = this.u2_1 - 1 | 0;
    this.v2_1 = this.u2_1;
    return this.d3_1.m(this.v2_1);
  };
  function AbstractMutableList$SubList(list, fromIndex, toIndex) {
    AbstractMutableList.call(this);
    this.i3_1 = list;
    this.j3_1 = fromIndex;
    this.k3_1 = 0;
    AbstractList$Companion$instance.m2(this.j3_1, toIndex, this.i3_1.l());
    this.k3_1 = toIndex - this.j3_1 | 0;
  }
  protoOf(AbstractMutableList$SubList).l3 = function (index, element) {
    AbstractList$Companion$instance.e3(index, this.k3_1);
    this.i3_1.l3(this.j3_1 + index | 0, element);
    this.k3_1 = this.k3_1 + 1 | 0;
  };
  protoOf(AbstractMutableList$SubList).m = function (index) {
    AbstractList$Companion$instance.m3(index, this.k3_1);
    return this.i3_1.m(this.j3_1 + index | 0);
  };
  protoOf(AbstractMutableList$SubList).z2 = function (index) {
    AbstractList$Companion$instance.m3(index, this.k3_1);
    var result = this.i3_1.z2(this.j3_1 + index | 0);
    this.k3_1 = this.k3_1 - 1 | 0;
    return result;
  };
  protoOf(AbstractMutableList$SubList).n2 = function (index, element) {
    AbstractList$Companion$instance.m3(index, this.k3_1);
    return this.i3_1.n2(this.j3_1 + index | 0, element);
  };
  protoOf(AbstractMutableList$SubList).l = function () {
    return this.k3_1;
  };
  protoOf(AbstractMutableList$SubList).s2 = function () {
    return this.i3_1.s2();
  };
  function AbstractMutableList$AbstractMutableList$removeAll$lambda($elements) {
    return function (it) {
      return $elements.t(it);
    };
  }
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.y2_1 = 0;
  }
  protoOf(AbstractMutableList).h = function (element) {
    this.s2();
    this.l3(this.l(), element);
    return true;
  };
  protoOf(AbstractMutableList).t2 = function (elements) {
    this.s2();
    return removeAll(this, AbstractMutableList$AbstractMutableList$removeAll$lambda(elements));
  };
  protoOf(AbstractMutableList).i = function () {
    return new AbstractMutableList$IteratorImpl(this);
  };
  protoOf(AbstractMutableList).t = function (element) {
    return this.p1(element) >= 0;
  };
  protoOf(AbstractMutableList).p1 = function (element) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.i();
      while (_iterator__ex2g4s.j()) {
        var item = _iterator__ex2g4s.k();
        if (equals(item, element)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMutableList).q = function (index) {
    return new AbstractMutableList$ListIteratorImpl(this, index);
  };
  protoOf(AbstractMutableList).q1 = function (fromIndex, toIndex) {
    return new AbstractMutableList$SubList(this, fromIndex, toIndex);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) && isInterface(other, KtList)))
      return false;
    return AbstractList$Companion$instance.n3(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return AbstractList$Companion$instance.o3(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.r3_1 = null;
    this.s3_1 = null;
  }
  protoOf(AbstractMutableMap).t3 = function () {
    return new HashMapKeysDefault(this);
  };
  protoOf(AbstractMutableMap).u3 = function () {
    return new HashMapValuesDefault(this);
  };
  protoOf(AbstractMutableMap).u1 = function () {
    var tmp0_elvis_lhs = this.r3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = this.t3();
      this.r3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractMutableMap).v1 = function () {
    var tmp0_elvis_lhs = this.s3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = this.u3();
      this.s3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractMutableMap).w3 = function (key) {
    this.s2();
    var iter = this.v().i();
    while (iter.j()) {
      var entry = iter.k();
      var k = entry.w();
      if (equals(key, k)) {
        var value = entry.x();
        iter.x2();
        return value;
      }
    }
    return null;
  };
  protoOf(AbstractMutableMap).s2 = function () {
  };
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) && isInterface(other, KtSet)))
      return false;
    return AbstractSet$Companion$instance.a4(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return AbstractSet$Companion$instance.b4(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(capacity);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function resetAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4[index] = null;
  }
  var ArrayList$Companion$instance;
  function ArrayList$Companion$getInstance() {
    ArrayList$static_init();
    return ArrayList$Companion$instance;
  }
  var ArrayList$static_init_state;
  function ArrayList$static_init() {
    var state = ArrayList$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ArrayList);
    }
    ArrayList$static_init_state = 0;
    try {
      if (ArrayList$Companion$instance == null)
        new ArrayList$Companion();
    } catch ($p) {
      var reason = $p;
      ArrayList$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ArrayList$Companion() {
    ArrayList$Companion$instance = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$_0(0);
    this_0.p_1 = true;
    this.c4_1 = this_0;
  }
  function ArrayList$ArrayList_init_$Init$($this) {
    ArrayList$static_init();
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList$ArrayList_init_$Create$() {
    return ArrayList$ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList$ArrayList_init_$Init$_0(initialCapacity, $this) {
    ArrayList$static_init();
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList$ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList$ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList$ArrayList_init_$Init$_1(elements, $this) {
    ArrayList$static_init();
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList$ArrayList_init_$Create$_1(elements) {
    return ArrayList$ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList$increaseLength($this, amount) {
    var previous = $this.l();
    // Inline function 'kotlin.js.asDynamic' call
    $this.o_1.length = $this.l() + amount | 0;
    return previous;
  }
  function ArrayList$rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    AbstractList$Companion$instance.m3(index, $this.l());
    return index;
  }
  function ArrayList$insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    AbstractList$Companion$instance.e3(index, $this.l());
    return index;
  }
  function ArrayList(array) {
    ArrayList$Companion$getInstance();
    ArrayList$static_init();
    AbstractMutableList.call(this);
    this.o_1 = array;
    this.p_1 = false;
  }
  protoOf(ArrayList).d4 = function () {
    this.s2();
    this.p_1 = true;
    return this.l() > 0 ? this : ArrayList$Companion$getInstance().c4_1;
  };
  protoOf(ArrayList).l = function () {
    return this.o_1.length;
  };
  protoOf(ArrayList).m = function (index) {
    return this.o_1[ArrayList$rangeCheck(this, index)];
  };
  protoOf(ArrayList).n2 = function (index, element) {
    this.s2();
    ArrayList$rangeCheck(this, index);
    // Inline function 'kotlin.apply' call
    var this_0 = this.o_1[index];
    this.o_1[index] = element;
    return this_0;
  };
  protoOf(ArrayList).h = function (element) {
    this.s2();
    // Inline function 'kotlin.js.asDynamic' call
    this.o_1.push(element);
    this.y2_1 = this.y2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).l3 = function (index, element) {
    this.s2();
    // Inline function 'kotlin.js.asDynamic' call
    this.o_1.splice(ArrayList$insertionRangeCheck(this, index), 0, element);
    this.y2_1 = this.y2_1 + 1 | 0;
  };
  protoOf(ArrayList).r = function (elements) {
    this.s2();
    if (elements.s())
      return false;
    var offset = ArrayList$increaseLength(this, elements.l());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = elements.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      this.o_1[offset + index_0 | 0] = item;
    }
    this.y2_1 = this.y2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).z2 = function (index) {
    this.s2();
    ArrayList$rangeCheck(this, index);
    this.y2_1 = this.y2_1 + 1 | 0;
    var tmp;
    if (index === get_lastIndex_0(this)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.o_1.pop();
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.o_1.splice(index, 1)[0];
    }
    return tmp;
  };
  protoOf(ArrayList).p1 = function (element) {
    return indexOf(this.o_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.o_1);
  };
  protoOf(ArrayList).e4 = function () {
    return [].slice.call(this.o_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.e4();
  };
  protoOf(ArrayList).s2 = function () {
    if (this.p_1)
      throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  var _stableSortingIsSupported;
  function sortArrayWith(array, comparator) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArrayWith$lambda(comparator);
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex(array), comparator);
    }
  }
  function getStableSortingIsSupported() {
    var tmp0_safe_receiver = _stableSortingIsSupported;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    _stableSortingIsSupported = false;
    // Inline function 'kotlin.js.unsafeCast' call
    var array = [];
    var inductionVariable = 0;
    if (inductionVariable < 600)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        array.push(index);
      }
       while (inductionVariable < 600);
    var comparison = getStableSortingIsSupported$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
    var inductionVariable_0 = 1;
    var last = array.length;
    if (inductionVariable_0 < last)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = array[index_0 - 1 | 0];
        var b = array[index_0];
        if ((a & 3) === (b & 3) && a >= b)
          return false;
      }
       while (inductionVariable_0 < last);
    _stableSortingIsSupported = true;
    return true;
  }
  function mergeSort(array, start, endInclusive, comparator) {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = array.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var buffer = Array(size);
    var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
    if (!(result === array)) {
      var inductionVariable = start;
      if (inductionVariable <= endInclusive)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          array[i] = result[i];
        }
         while (!(i === endInclusive));
    }
  }
  function mergeSort_0(array, buffer, start, end, comparator) {
    if (start === end) {
      return array;
    }
    var median = (start + end | 0) / 2 | 0;
    var left = mergeSort_0(array, buffer, start, median, comparator);
    var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
    var target = left === buffer ? array : buffer;
    var leftIndex = start;
    var rightIndex = median + 1 | 0;
    var inductionVariable = start;
    if (inductionVariable <= end)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (leftIndex <= median && rightIndex <= end) {
          var leftValue = left[leftIndex];
          var rightValue = right[rightIndex];
          if (comparator.compare(leftValue, rightValue) <= 0) {
            target[i] = leftValue;
            leftIndex = leftIndex + 1 | 0;
          } else {
            target[i] = rightValue;
            rightIndex = rightIndex + 1 | 0;
          }
        } else if (leftIndex <= median) {
          target[i] = left[leftIndex];
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = right[rightIndex];
          rightIndex = rightIndex + 1 | 0;
        }
      }
       while (!(i === end));
    return target;
  }
  function sortArrayWith$lambda($comparator) {
    return function (a, b) {
      return $comparator.compare(a, b);
    };
  }
  function getStableSortingIsSupported$lambda(a, b) {
    return (a & 3) - (b & 3) | 0;
  }
  function HashMap$HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.j4_1 = internalMap;
    return $this;
  }
  function HashMap$HashMap_init_$Init$_0($this) {
    HashMap$HashMap_init_$Init$(InternalHashMap$InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap$HashMap_init_$Create$() {
    return HashMap$HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  function HashMap$HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashMap$HashMap_init_$Init$(InternalHashMap$InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashMap$HashMap_init_$Init$_2(initialCapacity, $this) {
    HashMap$HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashMap$HashMap_init_$Create$_0(initialCapacity) {
    return HashMap$HashMap_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashMap)));
  }
  function HashMap$HashMap_init_$Init$_3(original, $this) {
    HashMap$HashMap_init_$Init$(InternalHashMap$InternalHashMap_init_$Create$_1(original), $this);
    return $this;
  }
  protoOf(HashMap).r1 = function (key) {
    return this.j4_1.l4(key);
  };
  protoOf(HashMap).s1 = function (value) {
    return this.j4_1.s1(value);
  };
  protoOf(HashMap).t3 = function () {
    return new HashMapKeys(this.j4_1);
  };
  protoOf(HashMap).u3 = function () {
    return new HashMapValues(this.j4_1);
  };
  protoOf(HashMap).v = function () {
    var tmp0_elvis_lhs = this.k4_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.j4_1);
      this.k4_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).t1 = function (key) {
    return this.j4_1.t1(key);
  };
  protoOf(HashMap).v3 = function (key, value) {
    return this.j4_1.v3(key, value);
  };
  protoOf(HashMap).w3 = function (key) {
    return this.j4_1.w3(key);
  };
  protoOf(HashMap).l = function () {
    return this.j4_1.l();
  };
  protoOf(HashMap).m4 = function (from) {
    return this.j4_1.m4(from);
  };
  function HashMap() {
    this.k4_1 = null;
  }
  function HashMapKeys(backing) {
    AbstractMutableSet.call(this);
    this.n4_1 = backing;
  }
  protoOf(HashMapKeys).l = function () {
    return this.n4_1.l();
  };
  protoOf(HashMapKeys).s = function () {
    return this.n4_1.l() === 0;
  };
  protoOf(HashMapKeys).t = function (element) {
    return this.n4_1.l4(element);
  };
  protoOf(HashMapKeys).h = function (element) {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapKeys).r = function (elements) {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapKeys).i = function () {
    return this.n4_1.o4();
  };
  protoOf(HashMapKeys).s2 = function () {
    return this.n4_1.p4();
  };
  function HashMapValues(backing) {
    AbstractMutableCollection.call(this);
    this.q4_1 = backing;
  }
  protoOf(HashMapValues).l = function () {
    return this.q4_1.l();
  };
  protoOf(HashMapValues).s = function () {
    return this.q4_1.l() === 0;
  };
  protoOf(HashMapValues).r4 = function (element) {
    return this.q4_1.s1(element);
  };
  protoOf(HashMapValues).t = function (element) {
    if (!true)
      return false;
    return this.r4(element);
  };
  protoOf(HashMapValues).s4 = function (element) {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).h = function (element) {
    return this.s4(element);
  };
  protoOf(HashMapValues).t4 = function (elements) {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).r = function (elements) {
    return this.t4(elements);
  };
  protoOf(HashMapValues).i = function () {
    return this.q4_1.u4();
  };
  protoOf(HashMapValues).s2 = function () {
    return this.q4_1.p4();
  };
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).i = function () {
    return this.w4_1.x4();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.w4_1 = backing;
  }
  protoOf(HashMapEntrySetBase).l = function () {
    return this.w4_1.l();
  };
  protoOf(HashMapEntrySetBase).s = function () {
    return this.w4_1.l() === 0;
  };
  protoOf(HashMapEntrySetBase).y4 = function (element) {
    return this.w4_1.a5(element);
  };
  protoOf(HashMapEntrySetBase).t = function (element) {
    if (!(!(element == null) && isInterface(element, Map$Entry)))
      return false;
    var tmp = ensureNotNull(element);
    return this.y4(isInterface(tmp, Map$Entry) ? tmp : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).z4 = function (element) {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).h = function (element) {
    var tmp = ensureNotNull(element);
    return this.z4(isInterface(tmp, Map$Entry) ? tmp : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).r = function (elements) {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).o1 = function (elements) {
    return this.w4_1.b5(elements);
  };
  protoOf(HashMapEntrySetBase).s2 = function () {
    return this.w4_1.p4();
  };
  function HashMapKeysDefault$iterator$1($entryIterator) {
    this.c5_1 = $entryIterator;
  }
  protoOf(HashMapKeysDefault$iterator$1).j = function () {
    return this.c5_1.j();
  };
  protoOf(HashMapKeysDefault$iterator$1).k = function () {
    return this.c5_1.k().w();
  };
  protoOf(HashMapKeysDefault$iterator$1).x2 = function () {
    return this.c5_1.x2();
  };
  function HashMapKeysDefault(backingMap) {
    AbstractMutableSet.call(this);
    this.d5_1 = backingMap;
  }
  protoOf(HashMapKeysDefault).e5 = function (element) {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$_0('Add is not supported on keys');
  };
  protoOf(HashMapKeysDefault).h = function (element) {
    return this.e5(element);
  };
  protoOf(HashMapKeysDefault).l4 = function (element) {
    return this.d5_1.r1(element);
  };
  protoOf(HashMapKeysDefault).t = function (element) {
    if (!true)
      return false;
    return this.l4(element);
  };
  protoOf(HashMapKeysDefault).i = function () {
    var entryIterator = this.d5_1.v().i();
    return new HashMapKeysDefault$iterator$1(entryIterator);
  };
  protoOf(HashMapKeysDefault).l = function () {
    return this.d5_1.l();
  };
  protoOf(HashMapKeysDefault).s2 = function () {
    return this.d5_1.s2();
  };
  function HashMapValuesDefault$iterator$1($entryIterator) {
    this.f5_1 = $entryIterator;
  }
  protoOf(HashMapValuesDefault$iterator$1).j = function () {
    return this.f5_1.j();
  };
  protoOf(HashMapValuesDefault$iterator$1).k = function () {
    return this.f5_1.k().x();
  };
  protoOf(HashMapValuesDefault$iterator$1).x2 = function () {
    return this.f5_1.x2();
  };
  function HashMapValuesDefault(backingMap) {
    AbstractMutableCollection.call(this);
    this.g5_1 = backingMap;
  }
  protoOf(HashMapValuesDefault).s4 = function (element) {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
  };
  protoOf(HashMapValuesDefault).h = function (element) {
    return this.s4(element);
  };
  protoOf(HashMapValuesDefault).r4 = function (element) {
    return this.g5_1.s1(element);
  };
  protoOf(HashMapValuesDefault).t = function (element) {
    if (!true)
      return false;
    return this.r4(element);
  };
  protoOf(HashMapValuesDefault).i = function () {
    var entryIterator = this.g5_1.v().i();
    return new HashMapValuesDefault$iterator$1(entryIterator);
  };
  protoOf(HashMapValuesDefault).l = function () {
    return this.g5_1.l();
  };
  protoOf(HashMapValuesDefault).s2 = function () {
    return this.g5_1.s2();
  };
  function HashSet$HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.a1_1 = map;
    return $this;
  }
  function HashSet$HashSet_init_$Init$_0($this) {
    HashSet$HashSet_init_$Init$(InternalHashMap$InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet$HashSet_init_$Create$() {
    return HashSet$HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  function HashSet$HashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashSet$HashSet_init_$Init$(InternalHashMap$InternalHashMap_init_$Create$_2(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashSet$HashSet_init_$Init$_2(initialCapacity, $this) {
    HashSet$HashSet_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashSet$HashSet_init_$Create$_0(initialCapacity) {
    return HashSet$HashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).h = function (element) {
    return this.a1_1.v3(element, true) == null;
  };
  protoOf(HashSet).t = function (element) {
    return this.a1_1.l4(element);
  };
  protoOf(HashSet).s = function () {
    return this.a1_1.l() === 0;
  };
  protoOf(HashSet).i = function () {
    return this.a1_1.o4();
  };
  protoOf(HashSet).l = function () {
    return this.a1_1.l();
  };
  function HashSet() {
  }
  var InternalHashMap$Companion$instance;
  function InternalHashMap$Companion$computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast(capacity, 1), 3));
  }
  function InternalHashMap$Companion$computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function InternalHashMap$EntryRef$checkForComodification($this) {
    if (!($this.r5_1.o5_1 === $this.t5_1))
      throw ConcurrentModificationException$ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap$InternalHashMap_init_$Init$($this) {
    InternalHashMap$InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap$InternalHashMap_init_$Create$() {
    return InternalHashMap$InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap$InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(InternalHashMap$Companion$computeHashSize(InternalHashMap$Companion$instance, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap$InternalHashMap_init_$Create$_0(initialCapacity) {
    return InternalHashMap$InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap$InternalHashMap_init_$Init$_1(original, $this) {
    InternalHashMap$InternalHashMap_init_$Init$_0(original.l(), $this);
    $this.m4(original);
    return $this;
  }
  function InternalHashMap$InternalHashMap_init_$Create$_1(original) {
    return InternalHashMap$InternalHashMap_init_$Init$_1(original, objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap$InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, $this) {
    InternalHashMap$InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    if (!(loadFactor > 0)) {
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap$InternalHashMap_init_$Create$_2(initialCapacity, loadFactor) {
    return InternalHashMap$InternalHashMap_init_$Init$_2(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap$_get_capacity__buo70k($this) {
    return $this.h5_1.length;
  }
  function InternalHashMap$_get_hashSize__jh291t($this) {
    return $this.k5_1.length;
  }
  function InternalHashMap$registerModification($this) {
    $this.o5_1 = $this.o5_1 + 1 | 0;
  }
  function InternalHashMap$ensureExtraCapacity($this, n) {
    if (InternalHashMap$shouldCompact($this, n)) {
      InternalHashMap$compact($this, true);
    } else {
      InternalHashMap$ensureCapacity($this, $this.m5_1 + n | 0);
    }
  }
  function InternalHashMap$shouldCompact($this, extraCapacity) {
    var spareCapacity = InternalHashMap$_get_capacity__buo70k($this) - $this.m5_1 | 0;
    var gaps = $this.m5_1 - $this.l() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (InternalHashMap$_get_capacity__buo70k($this) / 4 | 0);
  }
  function InternalHashMap$ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException$RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > InternalHashMap$_get_capacity__buo70k($this)) {
      var newSize = AbstractList$Companion$instance.u5(InternalHashMap$_get_capacity__buo70k($this), minCapacity);
      $this.h5_1 = copyOfUninitializedElements($this.h5_1, newSize);
      var tmp0_safe_receiver = $this.i5_1;
      $this.i5_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.j5_1 = copyOf($this.j5_1, newSize);
      var newHashSize = InternalHashMap$Companion$computeHashSize(InternalHashMap$Companion$instance, newSize);
      if (newHashSize > InternalHashMap$_get_hashSize__jh291t($this)) {
        InternalHashMap$rehash($this, newHashSize);
      }
    }
  }
  function InternalHashMap$allocateValuesArray($this) {
    var curValuesArray = $this.i5_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(InternalHashMap$_get_capacity__buo70k($this));
    $this.i5_1 = newValuesArray;
    return newValuesArray;
  }
  function InternalHashMap$hash($this, key) {
    return key == null ? 0 : imul(hashCode_0(key), -1640531527) >>> $this.n5_1 | 0;
  }
  function InternalHashMap$compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.i5_1;
    while (i < $this.m5_1) {
      var hash = $this.j5_1[i];
      if (hash >= 0) {
        $this.h5_1[j] = $this.h5_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.j5_1[j] = hash;
          $this.k5_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.h5_1, j, $this.m5_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.m5_1);
    }
    $this.m5_1 = j;
  }
  function InternalHashMap$rehash($this, newHashSize) {
    InternalHashMap$registerModification($this);
    if ($this.m5_1 > $this.p5_1) {
      InternalHashMap$compact($this, false);
    }
    $this.k5_1 = new Int32Array(newHashSize);
    $this.n5_1 = InternalHashMap$Companion$computeShift(InternalHashMap$Companion$instance, newHashSize);
    var i = 0;
    while (i < $this.m5_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!InternalHashMap$putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException$IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function InternalHashMap$putRehash($this, i) {
    var hash = InternalHashMap$hash($this, $this.h5_1[i]);
    var probesLeft = $this.l5_1;
    while (true) {
      var index = $this.k5_1[hash];
      if (index === 0) {
        $this.k5_1[hash] = i + 1 | 0;
        $this.j5_1[i] = hash;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash;
      hash = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash = InternalHashMap$_get_hashSize__jh291t($this) - 1 | 0;
    }
  }
  function InternalHashMap$findKey($this, key) {
    var hash = InternalHashMap$hash($this, key);
    var probesLeft = $this.l5_1;
    while (true) {
      var index = $this.k5_1[hash];
      if (index === 0)
        return -1;
      if (equals($this.h5_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash;
      hash = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash = InternalHashMap$_get_hashSize__jh291t($this) - 1 | 0;
    }
  }
  function InternalHashMap$findValue($this, value) {
    var i = $this.m5_1;
    $l$loop: while (true) {
      i = i - 1 | 0;
      if (!(i >= 0)) {
        break $l$loop;
      }
      if ($this.j5_1[i] >= 0 && equals(ensureNotNull($this.i5_1)[i], value))
        return i;
    }
    return -1;
  }
  function InternalHashMap$addKey($this, key) {
    $this.p4();
    retry: while (true) {
      var hash = InternalHashMap$hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.l5_1, 2), InternalHashMap$_get_hashSize__jh291t($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.k5_1[hash];
        if (index === 0) {
          if ($this.m5_1 >= InternalHashMap$_get_capacity__buo70k($this)) {
            InternalHashMap$ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.m5_1;
          $this.m5_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.h5_1[putIndex] = key;
          $this.j5_1[putIndex] = hash;
          $this.k5_1[hash] = putIndex + 1 | 0;
          $this.p5_1 = $this.p5_1 + 1 | 0;
          InternalHashMap$registerModification($this);
          if (probeDistance > $this.l5_1)
            $this.l5_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.h5_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          InternalHashMap$rehash($this, imul(InternalHashMap$_get_hashSize__jh291t($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash;
        hash = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash = InternalHashMap$_get_hashSize__jh291t($this) - 1 | 0;
      }
    }
  }
  function InternalHashMap$removeEntryAt($this, index) {
    resetAt($this.h5_1, index);
    var tmp0_safe_receiver = $this.i5_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetAt(tmp0_safe_receiver, index);
    }
    InternalHashMap$removeHashAt($this, $this.j5_1[index]);
    $this.j5_1[index] = -1;
    $this.p5_1 = $this.p5_1 - 1 | 0;
    InternalHashMap$registerModification($this);
  }
  function InternalHashMap$removeHashAt($this, removedHash) {
    var hash = removedHash;
    var hole = removedHash;
    var probeDistance = 0;
    while (true) {
      var _unary__edvuaz = hash;
      hash = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash = InternalHashMap$_get_hashSize__jh291t($this) - 1 | 0;
      var index = $this.k5_1[hash];
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > $this.l5_1) {
        $this.k5_1[hole] = 0;
        return Unit$instance;
      }
      if (index === 0) {
        $this.k5_1[hole] = 0;
        return Unit$instance;
      }
      var otherHash = InternalHashMap$hash($this, $this.h5_1[index - 1 | 0]);
      if (((otherHash - hash | 0) & (InternalHashMap$_get_hashSize__jh291t($this) - 1 | 0)) >= probeDistance) {
        $this.k5_1[hole] = index;
        $this.j5_1[index - 1 | 0] = hole;
        hole = hash;
        probeDistance = 0;
      }
    }
  }
  function InternalHashMap$contentEquals($this, other) {
    return $this.p5_1 === other.l() && $this.b5(other.v());
  }
  function InternalHashMap$putEntry($this, entry) {
    var index = InternalHashMap$addKey($this, entry.w());
    var valuesArray = InternalHashMap$allocateValuesArray($this);
    if (index >= 0) {
      valuesArray[index] = entry.x();
      return true;
    }
    var oldValue = valuesArray[(-index | 0) - 1 | 0];
    if (!equals(entry.x(), oldValue)) {
      valuesArray[(-index | 0) - 1 | 0] = entry.x();
      return true;
    }
    return false;
  }
  function InternalHashMap$putAllEntries($this, from) {
    if (from.s())
      return false;
    InternalHashMap$ensureExtraCapacity($this, from.l());
    var it = from.i();
    var updated = false;
    while (it.j()) {
      if (InternalHashMap$putEntry($this, it.k()))
        updated = true;
    }
    return updated;
  }
  function InternalHashMap$Companion() {
    this.v5_1 = -1640531527;
    this.w5_1 = 8;
    this.x5_1 = 2;
    this.y5_1 = -1;
  }
  function InternalHashMap$Itr(map) {
    this.z5_1 = map;
    this.a6_1 = 0;
    this.b6_1 = -1;
    this.c6_1 = this.z5_1.o5_1;
    this.d6();
  }
  protoOf(InternalHashMap$Itr).d6 = function () {
    while (this.a6_1 < this.z5_1.m5_1 && this.z5_1.j5_1[this.a6_1] < 0) {
      this.a6_1 = this.a6_1 + 1 | 0;
    }
  };
  protoOf(InternalHashMap$Itr).j = function () {
    return this.a6_1 < this.z5_1.m5_1;
  };
  protoOf(InternalHashMap$Itr).x2 = function () {
    this.e6();
    // Inline function 'kotlin.check' call
    if (!!(this.b6_1 === -1)) {
      var message = 'Call next() before removing element from the iterator.';
      throw IllegalStateException$IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.z5_1.p4();
    InternalHashMap$removeEntryAt(this.z5_1, this.b6_1);
    this.b6_1 = -1;
    this.c6_1 = this.z5_1.o5_1;
  };
  protoOf(InternalHashMap$Itr).e6 = function () {
    if (!(this.z5_1.o5_1 === this.c6_1))
      throw ConcurrentModificationException$ConcurrentModificationException_init_$Create$();
  };
  function InternalHashMap$KeysItr(map) {
    InternalHashMap$Itr.call(this, map);
  }
  protoOf(InternalHashMap$KeysItr).k = function () {
    this.e6();
    if (this.a6_1 >= this.z5_1.m5_1)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.a6_1;
    this.a6_1 = _unary__edvuaz + 1 | 0;
    this.b6_1 = _unary__edvuaz;
    var result = this.z5_1.h5_1[this.b6_1];
    this.d6();
    return result;
  };
  function InternalHashMap$ValuesItr(map) {
    InternalHashMap$Itr.call(this, map);
  }
  protoOf(InternalHashMap$ValuesItr).k = function () {
    this.e6();
    if (this.a6_1 >= this.z5_1.m5_1)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.a6_1;
    this.a6_1 = _unary__edvuaz + 1 | 0;
    this.b6_1 = _unary__edvuaz;
    var result = ensureNotNull(this.z5_1.i5_1)[this.b6_1];
    this.d6();
    return result;
  };
  function InternalHashMap$EntriesItr(map) {
    InternalHashMap$Itr.call(this, map);
  }
  protoOf(InternalHashMap$EntriesItr).k = function () {
    this.e6();
    if (this.a6_1 >= this.z5_1.m5_1)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.a6_1;
    this.a6_1 = _unary__edvuaz + 1 | 0;
    this.b6_1 = _unary__edvuaz;
    var result = new InternalHashMap$EntryRef(this.z5_1, this.b6_1);
    this.d6();
    return result;
  };
  protoOf(InternalHashMap$EntriesItr).r6 = function () {
    if (this.a6_1 >= this.z5_1.m5_1)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.a6_1;
    this.a6_1 = _unary__edvuaz + 1 | 0;
    this.b6_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.z5_1.h5_1[this.b6_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.z5_1.i5_1)[this.b6_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    var result = tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.d6();
    return result;
  };
  protoOf(InternalHashMap$EntriesItr).s6 = function (sb) {
    if (this.a6_1 >= this.z5_1.m5_1)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.a6_1;
    this.a6_1 = _unary__edvuaz + 1 | 0;
    this.b6_1 = _unary__edvuaz;
    var key = this.z5_1.h5_1[this.b6_1];
    if (equals(key, this.z5_1))
      sb.v6('(this Map)');
    else
      sb.u6(key);
    sb.w6(Char$__init__impl__fq95zl(61));
    var value = ensureNotNull(this.z5_1.i5_1)[this.b6_1];
    if (equals(value, this.z5_1))
      sb.v6('(this Map)');
    else
      sb.u6(value);
    this.d6();
  };
  function InternalHashMap$EntryRef(map, index) {
    this.r5_1 = map;
    this.s5_1 = index;
    this.t5_1 = this.r5_1.o5_1;
  }
  protoOf(InternalHashMap$EntryRef).w = function () {
    InternalHashMap$EntryRef$checkForComodification(this);
    return this.r5_1.h5_1[this.s5_1];
  };
  protoOf(InternalHashMap$EntryRef).x = function () {
    InternalHashMap$EntryRef$checkForComodification(this);
    return ensureNotNull(this.r5_1.i5_1)[this.s5_1];
  };
  protoOf(InternalHashMap$EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) && isInterface(other, Map$Entry)) {
      tmp_0 = equals(other.w(), this.w());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.x(), this.x());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(InternalHashMap$EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.w();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.x();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(InternalHashMap$EntryRef).toString = function () {
    return toString_0(this.w()) + '=' + toString_0(this.x());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.h5_1 = keysArray;
    this.i5_1 = valuesArray;
    this.j5_1 = presenceArray;
    this.k5_1 = hashArray;
    this.l5_1 = maxProbeDistance;
    this.m5_1 = length;
    this.n5_1 = InternalHashMap$Companion$computeShift(InternalHashMap$Companion$instance, InternalHashMap$_get_hashSize__jh291t(this));
    this.o5_1 = 0;
    this.p5_1 = 0;
    this.q5_1 = false;
  }
  protoOf(InternalHashMap).l = function () {
    return this.p5_1;
  };
  protoOf(InternalHashMap).x6 = function () {
    this.p4();
    this.q5_1 = true;
  };
  protoOf(InternalHashMap).s1 = function (value) {
    return InternalHashMap$findValue(this, value) >= 0;
  };
  protoOf(InternalHashMap).t1 = function (key) {
    var index = InternalHashMap$findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.i5_1)[index];
  };
  protoOf(InternalHashMap).l4 = function (key) {
    return InternalHashMap$findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).v3 = function (key, value) {
    var index = InternalHashMap$addKey(this, key);
    var valuesArray = InternalHashMap$allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).m4 = function (from) {
    this.p4();
    InternalHashMap$putAllEntries(this, from.v());
  };
  protoOf(InternalHashMap).w3 = function (key) {
    this.p4();
    var index = InternalHashMap$findKey(this, key);
    if (index < 0)
      return null;
    var oldValue = ensureNotNull(this.i5_1)[index];
    InternalHashMap$removeEntryAt(this, index);
    return oldValue;
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) && isInterface(other, KtMap)) {
        tmp_0 = InternalHashMap$contentEquals(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.x4();
    while (it.j()) {
      result = result + it.r6() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder$StringBuilder_init_$Create$(2 + imul(this.p5_1, 3) | 0);
    sb.v6('{');
    var i = 0;
    var it = this.x4();
    while (it.j()) {
      if (i > 0) {
        sb.v6(', ');
      }
      it.s6(sb);
      i = i + 1 | 0;
    }
    sb.v6('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).p4 = function () {
    if (this.q5_1)
      throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).a5 = function (entry) {
    var index = InternalHashMap$findKey(this, entry.w());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.i5_1)[index], entry.x());
  };
  protoOf(InternalHashMap).y6 = function (entry) {
    return this.a5(isInterface(entry, Map$Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).o4 = function () {
    return new InternalHashMap$KeysItr(this);
  };
  protoOf(InternalHashMap).u4 = function () {
    return new InternalHashMap$ValuesItr(this);
  };
  protoOf(InternalHashMap).x4 = function () {
    return new InternalHashMap$EntriesItr(this);
  };
  function InternalMap() {
  }
  var LinkedHashMap$EmptyHolder$instance;
  function LinkedHashMap$EmptyHolder$getInstance() {
    if (LinkedHashMap$EmptyHolder$instance == null)
      new LinkedHashMap$EmptyHolder();
    return LinkedHashMap$EmptyHolder$instance;
  }
  function LinkedHashMap$LinkedHashMap_init_$Init$($this) {
    HashMap$HashMap_init_$Init$_0($this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap$LinkedHashMap_init_$Create$() {
    return LinkedHashMap$LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap$LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
    HashMap$HashMap_init_$Init$_2(initialCapacity, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap$LinkedHashMap_init_$Create$_0(initialCapacity) {
    return LinkedHashMap$LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap$LinkedHashMap_init_$Init$_1(original, $this) {
    HashMap$HashMap_init_$Init$_3(original, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap$LinkedHashMap_init_$Create$_1(original) {
    return LinkedHashMap$LinkedHashMap_init_$Init$_1(original, objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap$LinkedHashMap_init_$Init$_2(internalMap, $this) {
    HashMap$HashMap_init_$Init$(internalMap, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap$LinkedHashMap_init_$Create$_2(internalMap) {
    return LinkedHashMap$LinkedHashMap_init_$Init$_2(internalMap, objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap$EmptyHolder() {
    LinkedHashMap$EmptyHolder$instance = this;
    // Inline function 'kotlin.also' call
    var this_0 = InternalHashMap$InternalHashMap_init_$Create$_0(0);
    this_0.x6();
    this.z6_1 = LinkedHashMap$LinkedHashMap_init_$Create$_2(this_0);
  }
  protoOf(LinkedHashMap).d4 = function () {
    this.j4_1.x6();
    var tmp;
    if (this.l() > 0) {
      tmp = this;
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = LinkedHashMap$EmptyHolder$getInstance().z6_1;
    }
    return tmp;
  };
  protoOf(LinkedHashMap).s2 = function () {
    return this.j4_1.p4();
  };
  function LinkedHashMap() {
  }
  function LinkedHashSet$LinkedHashSet_init_$Init$($this) {
    HashSet$HashSet_init_$Init$_0($this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet$LinkedHashSet_init_$Create$() {
    return LinkedHashSet$LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet$LinkedHashSet_init_$Init$_0(initialCapacity, loadFactor, $this) {
    HashSet$HashSet_init_$Init$_1(initialCapacity, loadFactor, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet$LinkedHashSet_init_$Init$_1(initialCapacity, $this) {
    LinkedHashSet$LinkedHashSet_init_$Init$_0(initialCapacity, 1.0, $this);
    return $this;
  }
  function LinkedHashSet$LinkedHashSet_init_$Create$_0(initialCapacity) {
    return LinkedHashSet$LinkedHashSet_init_$Init$_1(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
  }
  protoOf(LinkedHashSet).s2 = function () {
    return this.a1_1.p4();
  };
  function LinkedHashSet() {
  }
  function RandomAccess() {
  }
  function get_output() {
    _init_properties_console_kt__rfg7jv();
    return output;
  }
  var output;
  function BaseOutput() {
  }
  protoOf(BaseOutput).h7 = function () {
    this.i7('\n');
  };
  protoOf(BaseOutput).j7 = function (message) {
    this.i7(message);
    this.h7();
  };
  function NodeJsOutput(outputStream) {
    BaseOutput.call(this);
    this.k7_1 = outputStream;
  }
  protoOf(NodeJsOutput).i7 = function (message) {
    // Inline function 'kotlin.io.String' call
    var tmp1_elvis_lhs = message == null ? null : toString_1(message);
    var messageString = tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
    this.k7_1.write(messageString);
  };
  function BufferedOutputToConsoleLog() {
    BufferedOutput.call(this);
  }
  protoOf(BufferedOutputToConsoleLog).i7 = function (message) {
    // Inline function 'kotlin.io.String' call
    var tmp1_elvis_lhs = message == null ? null : toString_1(message);
    var s = tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
    // Inline function 'kotlin.text.nativeLastIndexOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var i = s.lastIndexOf('\n', 0);
    if (i >= 0) {
      this.m7_1 = this.m7_1 + substring_0(s, 0, i);
      this.n7();
      s = substring(s, i + 1 | 0);
    }
    this.m7_1 = this.m7_1 + s;
  };
  protoOf(BufferedOutputToConsoleLog).n7 = function () {
    console.log(this.m7_1);
    this.m7_1 = '';
  };
  function BufferedOutput() {
    BaseOutput.call(this);
    this.m7_1 = '';
  }
  protoOf(BufferedOutput).i7 = function (message) {
    // Inline function 'kotlin.io.String' call
    var tmp1_elvis_lhs = message == null ? null : toString_1(message);
    this.m7_1 = this.m7_1 + (tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs);
  };
  function println(message) {
    _init_properties_console_kt__rfg7jv();
    get_output().j7(message);
  }
  var properties_initialized_console_kt_gll9dl;
  function _init_properties_console_kt__rfg7jv() {
    var state = properties_initialized_console_kt_gll9dl;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_console_kt_gll9dl = 0;
    try {
      // Inline function 'kotlin.run' call
      var isNode = typeof process !== 'undefined' && process.versions && !!process.versions.node;
      output = isNode ? new NodeJsOutput(process.stdout) : new BufferedOutputToConsoleLog();
    } catch ($p) {
      var reason = $p;
      properties_initialized_console_kt_gll9dl = 2;
      staticInitializationFailure(reason);
    }
  }
  function NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$_0(message) {
    var tmp = NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Init$_0(message, objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$_0);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function throwNoWhenBranchMatchedException(subject) {
    var tmp0_elvis_lhs = getKClassFromExpression(subject).o7();
    throw NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$_0('No branch matched for subject: ' + toString_1(tmp0_elvis_lhs == null ? subject : tmp0_elvis_lhs));
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function roundToInt(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
    } else if (_this__u8e3s4 > 2147483647) {
      tmp = 2147483647;
    } else if (_this__u8e3s4 < -2147483648) {
      tmp = -2147483648;
    } else {
      tmp = numberToInt(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  function KClass() {
  }
  function KClassImpl() {
  }
  protoOf(KClassImpl).equals = function (other) {
    var tmp;
    if (other instanceof NothingKClassImpl) {
      tmp = false;
    } else {
      if (other instanceof KClassImpl) {
        tmp = (equals(this.p7(), other.p7()) && this.o7() == other.o7());
      } else {
        tmp = false;
      }
    }
    return tmp;
  };
  protoOf(KClassImpl).hashCode = function () {
    var tmp0_safe_receiver = this.o7();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(KClassImpl).toString = function () {
    return 'class ' + this.o7();
  };
  var NothingKClassImpl$instance;
  function NothingKClassImpl$getInstance() {
    if (NothingKClassImpl$instance == null)
      new NothingKClassImpl();
    return NothingKClassImpl$instance;
  }
  function NothingKClassImpl() {
    NothingKClassImpl$instance = this;
    KClassImpl.call(this);
    this.q7_1 = 'Nothing';
  }
  protoOf(NothingKClassImpl).o7 = function () {
    return this.q7_1;
  };
  protoOf(NothingKClassImpl).p7 = function () {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$_0("There's no native JS class for Nothing type");
  };
  protoOf(NothingKClassImpl).equals = function (other) {
    return other === this;
  };
  protoOf(NothingKClassImpl).hashCode = function () {
    return 0;
  };
  function PrimitiveKClassImpl(jClass, simpleName, isInstanceFunction) {
    KClassImpl.call(this);
    this.r7_1 = jClass;
    this.s7_1 = simpleName;
    this.t7_1 = isInstanceFunction;
  }
  protoOf(PrimitiveKClassImpl).p7 = function () {
    return this.r7_1;
  };
  protoOf(PrimitiveKClassImpl).o7 = function () {
    return this.s7_1;
  };
  function SimpleKClassImpl(jClass) {
    KClassImpl.call(this);
    this.u7_1 = jClass;
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_safe_receiver = this.u7_1.$metadata$;
    // Inline function 'kotlin.js.unsafeCast' call
    this.v7_1 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.simpleName;
  }
  protoOf(SimpleKClassImpl).p7 = function () {
    return this.u7_1;
  };
  protoOf(SimpleKClassImpl).o7 = function () {
    return this.v7_1;
  };
  function get_functionClasses() {
    _init_properties_primitives_kt__3fums4();
    return functionClasses;
  }
  var functionClasses;
  var PrimitiveClasses$instance;
  function PrimitiveClasses$getInstance() {
    if (PrimitiveClasses$instance == null)
      new PrimitiveClasses();
    return PrimitiveClasses$instance;
  }
  function PrimitiveClasses$PrimitiveClasses$anyClass$lambda(it) {
    return !(it == null);
  }
  function PrimitiveClasses$PrimitiveClasses$numberClass$lambda(it) {
    return isNumber(it);
  }
  function PrimitiveClasses$PrimitiveClasses$booleanClass$lambda(it) {
    return !(it == null) && typeof it === 'boolean';
  }
  function PrimitiveClasses$PrimitiveClasses$byteClass$lambda(it) {
    return !(it == null) && typeof it === 'number';
  }
  function PrimitiveClasses$PrimitiveClasses$shortClass$lambda(it) {
    return !(it == null) && typeof it === 'number';
  }
  function PrimitiveClasses$PrimitiveClasses$intClass$lambda(it) {
    return !(it == null) && typeof it === 'number';
  }
  function PrimitiveClasses$PrimitiveClasses$longClass$lambda(it) {
    return it instanceof Long;
  }
  function PrimitiveClasses$PrimitiveClasses$floatClass$lambda(it) {
    return !(it == null) && typeof it === 'number';
  }
  function PrimitiveClasses$PrimitiveClasses$doubleClass$lambda(it) {
    return !(it == null) && typeof it === 'number';
  }
  function PrimitiveClasses$PrimitiveClasses$arrayClass$lambda(it) {
    return !(it == null) && isArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$stringClass$lambda(it) {
    return !(it == null) && typeof it === 'string';
  }
  function PrimitiveClasses$PrimitiveClasses$throwableClass$lambda(it) {
    return it instanceof Error;
  }
  function PrimitiveClasses$PrimitiveClasses$booleanArrayClass$lambda(it) {
    return !(it == null) && isBooleanArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$charArrayClass$lambda(it) {
    return !(it == null) && isCharArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$byteArrayClass$lambda(it) {
    return !(it == null) && isByteArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$shortArrayClass$lambda(it) {
    return !(it == null) && isShortArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$intArrayClass$lambda(it) {
    return !(it == null) && isIntArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$bigintClass$lambda(it) {
    return typeof it === 'bigint';
  }
  function PrimitiveClasses$PrimitiveClasses$longArrayClass$lambda(it) {
    return !(it == null) && isLongArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$floatArrayClass$lambda(it) {
    return !(it == null) && isFloatArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$doubleArrayClass$lambda(it) {
    return !(it == null) && isDoubleArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$functionClass$lambda($arity) {
    return function (it) {
      var tmp;
      if (typeof it === 'function') {
        // Inline function 'kotlin.js.asDynamic' call
        tmp = it.length === $arity;
      } else {
        tmp = false;
      }
      return tmp;
    };
  }
  function PrimitiveClasses() {
    PrimitiveClasses$instance = this;
    var tmp = Object;
    this.anyClass = new PrimitiveKClassImpl(tmp, 'Any', PrimitiveClasses$PrimitiveClasses$anyClass$lambda);
    var tmp_0 = Number;
    this.numberClass = new PrimitiveKClassImpl(tmp_0, 'Number', PrimitiveClasses$PrimitiveClasses$numberClass$lambda);
    this.nothingClass = NothingKClassImpl$getInstance();
    var tmp_1 = Boolean;
    this.booleanClass = new PrimitiveKClassImpl(tmp_1, 'Boolean', PrimitiveClasses$PrimitiveClasses$booleanClass$lambda);
    var tmp_2 = Number;
    this.byteClass = new PrimitiveKClassImpl(tmp_2, 'Byte', PrimitiveClasses$PrimitiveClasses$byteClass$lambda);
    var tmp_3 = Number;
    this.shortClass = new PrimitiveKClassImpl(tmp_3, 'Short', PrimitiveClasses$PrimitiveClasses$shortClass$lambda);
    var tmp_4 = Number;
    this.intClass = new PrimitiveKClassImpl(tmp_4, 'Int', PrimitiveClasses$PrimitiveClasses$intClass$lambda);
    var tmp_5 = Long;
    this.longClass = new PrimitiveKClassImpl(tmp_5, 'Long', PrimitiveClasses$PrimitiveClasses$longClass$lambda);
    var tmp_6 = Number;
    this.floatClass = new PrimitiveKClassImpl(tmp_6, 'Float', PrimitiveClasses$PrimitiveClasses$floatClass$lambda);
    var tmp_7 = Number;
    this.doubleClass = new PrimitiveKClassImpl(tmp_7, 'Double', PrimitiveClasses$PrimitiveClasses$doubleClass$lambda);
    var tmp_8 = Array;
    this.arrayClass = new PrimitiveKClassImpl(tmp_8, 'Array', PrimitiveClasses$PrimitiveClasses$arrayClass$lambda);
    var tmp_9 = String;
    this.stringClass = new PrimitiveKClassImpl(tmp_9, 'String', PrimitiveClasses$PrimitiveClasses$stringClass$lambda);
    var tmp_10 = Error;
    this.throwableClass = new PrimitiveKClassImpl(tmp_10, 'Throwable', PrimitiveClasses$PrimitiveClasses$throwableClass$lambda);
    var tmp_11 = Array;
    this.booleanArrayClass = new PrimitiveKClassImpl(tmp_11, 'BooleanArray', PrimitiveClasses$PrimitiveClasses$booleanArrayClass$lambda);
    var tmp_12 = Uint16Array;
    this.charArrayClass = new PrimitiveKClassImpl(tmp_12, 'CharArray', PrimitiveClasses$PrimitiveClasses$charArrayClass$lambda);
    var tmp_13 = Int8Array;
    this.byteArrayClass = new PrimitiveKClassImpl(tmp_13, 'ByteArray', PrimitiveClasses$PrimitiveClasses$byteArrayClass$lambda);
    var tmp_14 = Int16Array;
    this.shortArrayClass = new PrimitiveKClassImpl(tmp_14, 'ShortArray', PrimitiveClasses$PrimitiveClasses$shortArrayClass$lambda);
    var tmp_15 = Int32Array;
    this.intArrayClass = new PrimitiveKClassImpl(tmp_15, 'IntArray', PrimitiveClasses$PrimitiveClasses$intArrayClass$lambda);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_16 = typeof BigInt === 'undefined' ? VOID : BigInt;
    this.bigIntClass = new PrimitiveKClassImpl(tmp_16, 'BigInt', PrimitiveClasses$PrimitiveClasses$bigintClass$lambda);
    var tmp_17 = Array;
    this.longArrayClass = new PrimitiveKClassImpl(tmp_17, 'LongArray', PrimitiveClasses$PrimitiveClasses$longArrayClass$lambda);
    var tmp_18 = Float32Array;
    this.floatArrayClass = new PrimitiveKClassImpl(tmp_18, 'FloatArray', PrimitiveClasses$PrimitiveClasses$floatArrayClass$lambda);
    var tmp_19 = Float64Array;
    this.doubleArrayClass = new PrimitiveKClassImpl(tmp_19, 'DoubleArray', PrimitiveClasses$PrimitiveClasses$doubleArrayClass$lambda);
  }
  protoOf(PrimitiveClasses).w7 = function () {
    return this.anyClass;
  };
  protoOf(PrimitiveClasses).x7 = function () {
    return this.numberClass;
  };
  protoOf(PrimitiveClasses).y7 = function () {
    return this.nothingClass;
  };
  protoOf(PrimitiveClasses).z7 = function () {
    return this.booleanClass;
  };
  protoOf(PrimitiveClasses).a8 = function () {
    return this.byteClass;
  };
  protoOf(PrimitiveClasses).b8 = function () {
    return this.shortClass;
  };
  protoOf(PrimitiveClasses).c8 = function () {
    return this.intClass;
  };
  protoOf(PrimitiveClasses).d8 = function () {
    return this.longClass;
  };
  protoOf(PrimitiveClasses).e8 = function () {
    return this.floatClass;
  };
  protoOf(PrimitiveClasses).f8 = function () {
    return this.doubleClass;
  };
  protoOf(PrimitiveClasses).g8 = function () {
    return this.arrayClass;
  };
  protoOf(PrimitiveClasses).h8 = function () {
    return this.stringClass;
  };
  protoOf(PrimitiveClasses).i8 = function () {
    return this.throwableClass;
  };
  protoOf(PrimitiveClasses).j8 = function () {
    return this.booleanArrayClass;
  };
  protoOf(PrimitiveClasses).k8 = function () {
    return this.charArrayClass;
  };
  protoOf(PrimitiveClasses).l8 = function () {
    return this.byteArrayClass;
  };
  protoOf(PrimitiveClasses).m8 = function () {
    return this.shortArrayClass;
  };
  protoOf(PrimitiveClasses).n8 = function () {
    return this.intArrayClass;
  };
  protoOf(PrimitiveClasses).o8 = function () {
    return this.bigIntClass;
  };
  protoOf(PrimitiveClasses).p8 = function () {
    return this.longArrayClass;
  };
  protoOf(PrimitiveClasses).q8 = function () {
    return this.floatArrayClass;
  };
  protoOf(PrimitiveClasses).r8 = function () {
    return this.doubleArrayClass;
  };
  protoOf(PrimitiveClasses).functionClass = function (arity) {
    var tmp0_elvis_lhs = get_functionClasses()[arity];
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.run' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = Function;
      var tmp_1 = 'Function' + arity;
      var result = new PrimitiveKClassImpl(tmp_0, tmp_1, PrimitiveClasses$PrimitiveClasses$functionClass$lambda(arity));
      // Inline function 'kotlin.js.asDynamic' call
      get_functionClasses()[arity] = result;
      tmp = result;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  var properties_initialized_primitives_kt_jle18u;
  function _init_properties_primitives_kt__3fums4() {
    var state = properties_initialized_primitives_kt_jle18u;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_primitives_kt_jle18u = 0;
    try {
      // Inline function 'kotlin.arrayOfNulls' call
      functionClasses = Array(0);
    } catch ($p) {
      var reason = $p;
      properties_initialized_primitives_kt_jle18u = 2;
      staticInitializationFailure(reason);
    }
  }
  function getKClass(jClass) {
    if (jClass === String) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      return PrimitiveClasses$getInstance().stringClass;
    }
    // Inline function 'kotlin.js.asDynamic' call
    var metadata = jClass.$metadata$;
    var tmp;
    if (metadata != null) {
      var tmp_0;
      if (metadata.$kClass$ == null) {
        var kClass = new SimpleKClassImpl(jClass);
        metadata.$kClass$ = kClass;
        tmp_0 = kClass;
      } else {
        tmp_0 = metadata.$kClass$;
      }
      tmp = tmp_0;
    } else {
      tmp = new SimpleKClassImpl(jClass);
    }
    return tmp;
  }
  function getKClassFromExpression(e) {
    switch (typeof e) {
      case 'string':
        var tmp = PrimitiveClasses$getInstance().stringClass;
        break;
      case 'number':
        var tmp_0;
        // Inline function 'kotlin.js.jsBitwiseOr' call

        // Inline function 'kotlin.js.asDynamic' call

        if ((e | 0) === e) {
          tmp_0 = PrimitiveClasses$getInstance().intClass;
        } else {
          tmp_0 = PrimitiveClasses$getInstance().doubleClass;
        }

        tmp = tmp_0;
        break;
      case 'bigint':
        tmp = false && BigInt.asIntN(64, e) === e ? PrimitiveClasses$getInstance().longClass : PrimitiveClasses$getInstance().bigIntClass;
        break;
      case 'boolean':
        tmp = PrimitiveClasses$getInstance().booleanClass;
        break;
      case 'function':
        // Inline function 'kotlin.js.asDynamic' call

        tmp = PrimitiveClasses$getInstance().functionClass(e.length);
        break;
      default:
        var tmp_1;
        if (isBooleanArray(e)) {
          tmp_1 = PrimitiveClasses$getInstance().booleanArrayClass;
        } else {
          if (isCharArray(e)) {
            tmp_1 = PrimitiveClasses$getInstance().charArrayClass;
          } else {
            if (isByteArray(e)) {
              tmp_1 = PrimitiveClasses$getInstance().byteArrayClass;
            } else {
              if (isShortArray(e)) {
                tmp_1 = PrimitiveClasses$getInstance().shortArrayClass;
              } else {
                if (isIntArray(e)) {
                  tmp_1 = PrimitiveClasses$getInstance().intArrayClass;
                } else {
                  if (isLongArray(e)) {
                    tmp_1 = PrimitiveClasses$getInstance().p8();
                  } else {
                    if (isFloatArray(e)) {
                      tmp_1 = PrimitiveClasses$getInstance().floatArrayClass;
                    } else {
                      if (isDoubleArray(e)) {
                        tmp_1 = PrimitiveClasses$getInstance().doubleArrayClass;
                      } else {
                        if (isInterface(e, KClass)) {
                          tmp_1 = getKClass(KClass);
                        } else {
                          if (isArray(e)) {
                            tmp_1 = PrimitiveClasses$getInstance().arrayClass;
                          } else {
                            var constructor = Object.getPrototypeOf(e).constructor;
                            var tmp_2;
                            if (constructor === Object) {
                              tmp_2 = PrimitiveClasses$getInstance().anyClass;
                            } else if (constructor === Error) {
                              tmp_2 = PrimitiveClasses$getInstance().throwableClass;
                            } else {
                              var jsClass = constructor;
                              tmp_2 = getKClass(jsClass);
                            }
                            tmp_1 = tmp_2;
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }

        tmp = tmp_1;
        break;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return tmp;
  }
  function StringBuilder$StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder$StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder$StringBuilder_init_$Create$(capacity) {
    return StringBuilder$StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder$StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder$StringBuilder_init_$Create$_0() {
    return StringBuilder$StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.t6_1 = content;
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.t6_1.length;
  };
  protoOf(StringBuilder).b = function (index) {
    // Inline function 'kotlin.text.getOrElse' call
    var this_0 = this.t6_1;
    var tmp;
    if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
      tmp = charSequenceGet(this_0, index);
    } else {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
    }
    return tmp;
  };
  protoOf(StringBuilder).c = function (startIndex, endIndex) {
    return substring_0(this.t6_1, startIndex, endIndex);
  };
  protoOf(StringBuilder).w6 = function (value) {
    this.t6_1 = this.t6_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).g = function (value) {
    this.t6_1 = this.t6_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).s8 = function (value, startIndex, endIndex) {
    return this.t8(value == null ? 'null' : value, startIndex, endIndex);
  };
  protoOf(StringBuilder).u6 = function (value) {
    this.t6_1 = this.t6_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).v6 = function (value) {
    this.t6_1 = this.t6_1 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.t6_1;
  };
  protoOf(StringBuilder).t8 = function (value, startIndex, endIndex) {
    var stringCsq = toString_1(value);
    AbstractList$Companion$instance.u8(startIndex, endIndex, stringCsq.length);
    this.t6_1 = this.t6_1 + substring_0(stringCsq, startIndex, endIndex);
    return this;
  };
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
  }
  function titlecaseChar(_this__u8e3s4) {
    return titlecaseCharImpl(_this__u8e3s4);
  }
  function toDouble(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.also' call
    var this_0 = +_this__u8e3s4;
    if (isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4))) {
      numberFormatError(_this__u8e3s4);
    }
    return this_0;
  }
  function toDoubleOrNull(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.takeIf' call
    var this_0 = +_this__u8e3s4;
    var tmp;
    if (!(isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4)))) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function digitOf(char, radix) {
    var tmp;
    if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(48)) >= 0 && Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(57)) <= 0) {
      tmp = Char$minus_impl_uffpsb(char, Char$__init__impl__fq95zl(48));
    } else if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(65)) >= 0 && Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(90)) <= 0) {
      tmp = Char$minus_impl_uffpsb(char, Char$__init__impl__fq95zl(65)) + 10 | 0;
    } else if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(97)) >= 0 && Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(122)) <= 0) {
      tmp = Char$minus_impl_uffpsb(char, Char$__init__impl__fq95zl(97)) + 10 | 0;
    } else if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(128)) < 0) {
      tmp = -1;
    } else if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(65313)) >= 0 && Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(65338)) <= 0) {
      tmp = Char$minus_impl_uffpsb(char, Char$__init__impl__fq95zl(65313)) + 10 | 0;
    } else if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(65345)) >= 0 && Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(65370)) <= 0) {
      tmp = Char$minus_impl_uffpsb(char, Char$__init__impl__fq95zl(65345)) + 10 | 0;
    } else {
      // Inline function 'kotlin.code' call
      var tmp$ret$0 = Char$toInt_impl_972ymf(char);
      tmp = digitToIntImpl(tmp$ret$0);
    }
    // Inline function 'kotlin.let' call
    var it = tmp;
    return it >= radix ? -1 : it;
  }
  function isNaN_1(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    switch (_this__u8e3s4.toLowerCase()) {
      case 'nan':
      case '+nan':
      case '-nan':
        return true;
      default:
        return false;
    }
  }
  function toInt(_this__u8e3s4) {
    var tmp0_elvis_lhs = toIntOrNull(_this__u8e3s4);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      numberFormatError(_this__u8e3s4);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  var Regex$Companion$instance;
  function Regex$Companion$getInstance() {
    Regex$static_init();
    return Regex$Companion$instance;
  }
  var Regex$static_init_state;
  function Regex$static_init() {
    var state = Regex$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Regex);
    }
    Regex$static_init_state = 0;
    try {
      if (Regex$Companion$instance == null)
        new Regex$Companion();
    } catch ($p) {
      var reason = $p;
      Regex$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Regex$Regex_init_$Init$(pattern, option, $this) {
    Regex$static_init();
    Regex.call($this, pattern, setOf(option));
    return $this;
  }
  function Regex$Regex_init_$Create$(pattern, option) {
    return Regex$Regex_init_$Init$(pattern, option, objectCreate(protoOf(Regex)));
  }
  function Regex$Regex_init_$Init$_0(pattern, $this) {
    Regex$static_init();
    Regex.call($this, pattern, emptySet());
    return $this;
  }
  function Regex$Regex_init_$Create$_0(pattern) {
    return Regex$Regex_init_$Init$_0(pattern, objectCreate(protoOf(Regex)));
  }
  function Regex$Companion() {
    Regex$Companion$instance = this;
    this.v8_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
    this.w8_1 = new RegExp('[\\\\$]', 'g');
    this.x8_1 = new RegExp('\\$', 'g');
  }
  protoOf(Regex$Companion).y8 = function (literal) {
    // Inline function 'kotlin.text.nativeReplace' call
    var pattern = this.v8_1;
    // Inline function 'kotlin.js.asDynamic' call
    return literal.replace(pattern, '\\$&');
  };
  protoOf(Regex$Companion).z8 = function (literal) {
    // Inline function 'kotlin.text.nativeReplace' call
    var pattern = this.x8_1;
    // Inline function 'kotlin.js.asDynamic' call
    return literal.replace(pattern, '$$$$');
  };
  function Regex$Regex$findAll$lambda(this$0, $input, $startIndex) {
    return function () {
      return this$0.f9($input, $startIndex);
    };
  }
  function Regex$Regex$findAll$lambda_0(match) {
    return match.k();
  }
  function Regex$Regex$replace$lambda($replacement) {
    return function (it) {
      return substituteGroupRefs(it, $replacement);
    };
  }
  function Regex(pattern, options) {
    Regex$Companion$getInstance();
    Regex$static_init();
    this.a9_1 = pattern;
    this.b9_1 = toSet_0(options);
    this.c9_1 = new RegExp(pattern, toFlags(options, 'gu'));
    this.d9_1 = null;
    this.e9_1 = null;
  }
  protoOf(Regex).f9 = function (input, startIndex) {
    if (startIndex < 0 || startIndex > charSequenceLength(input)) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('Start index out of bounds: ' + startIndex + ', input length: ' + charSequenceLength(input));
    }
    return findNext(this.c9_1, toString_1(input), startIndex, this.c9_1);
  };
  protoOf(Regex).g9 = function (input, startIndex, $super) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    return $super === VOID ? this.f9(input, startIndex) : $super.f9.call(this, input, startIndex);
  };
  protoOf(Regex).h9 = function (input, startIndex) {
    if (startIndex < 0 || startIndex > charSequenceLength(input)) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('Start index out of bounds: ' + startIndex + ', input length: ' + charSequenceLength(input));
    }
    var tmp = Regex$Regex$findAll$lambda(this, input, startIndex);
    return generateSequence(tmp, Regex$Regex$findAll$lambda_0);
  };
  protoOf(Regex).i9 = function (input, startIndex, $super) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    return $super === VOID ? this.h9(input, startIndex) : $super.h9.call(this, input, startIndex);
  };
  protoOf(Regex).j9 = function (input, replacement) {
    if (!contains_0(replacement, Char$__init__impl__fq95zl(92)) && !contains_0(replacement, Char$__init__impl__fq95zl(36))) {
      var tmp0 = toString_1(input);
      // Inline function 'kotlin.text.nativeReplace' call
      var pattern = this.c9_1;
      // Inline function 'kotlin.js.asDynamic' call
      return tmp0.replace(pattern, replacement);
    }
    return this.k9(input, Regex$Regex$replace$lambda(replacement));
  };
  protoOf(Regex).k9 = function (input, transform) {
    var match = this.g9(input);
    if (match == null)
      return toString_1(input);
    var lastStart = 0;
    var length = charSequenceLength(input);
    var sb = StringBuilder$StringBuilder_init_$Create$(length);
    do {
      var foundMatch = ensureNotNull(match);
      sb.s8(input, lastStart, foundMatch.l9().p9());
      sb.g(transform(foundMatch));
      lastStart = foundMatch.l9().q9() + 1 | 0;
      match = foundMatch.k();
    }
     while (lastStart < length && !(match == null));
    if (lastStart < length) {
      sb.s8(input, lastStart, length);
    }
    return sb.toString();
  };
  protoOf(Regex).toString = function () {
    return this.c9_1.toString();
  };
  var RegexOption$static_init_state;
  function RegexOption$static_init() {
    var state = RegexOption$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(RegexOption);
    }
    RegexOption$static_init_state = 0;
    try {
      RegexOption$IGNORE_CASE$instance = new RegexOption('IGNORE_CASE', 0, 'i');
      RegexOption$MULTILINE$instance = new RegexOption('MULTILINE', 1, 'm');
    } catch ($p) {
      var reason = $p;
      RegexOption$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var RegexOption$IGNORE_CASE$instance;
  var RegexOption$MULTILINE$instance;
  function RegexOption$IGNORE_CASE$getInstance() {
    RegexOption$static_init();
    return RegexOption$IGNORE_CASE$instance;
  }
  function RegexOption(name, ordinal, value) {
    Enum.call(this, name, ordinal);
    this.t9_1 = value;
  }
  function toFlags(_this__u8e3s4, prepend) {
    return joinToString_0(_this__u8e3s4, '', prepend, VOID, VOID, VOID, toFlags$lambda);
  }
  function findNext(_this__u8e3s4, input, from, nextPattern) {
    _this__u8e3s4.lastIndex = from;
    var match = _this__u8e3s4.exec(input);
    if (match == null)
      return null;
    var range = numberRangeToNumber(match.index, _this__u8e3s4.lastIndex - 1 | 0);
    return new findNext$1(range, match, nextPattern, input);
  }
  function substituteGroupRefs(match, replacement) {
    var index = 0;
    var result = StringBuilder$StringBuilder_init_$Create$_0();
    while (index < replacement.length) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var char = charCodeAt(replacement, _unary__edvuaz);
      if (char === Char$__init__impl__fq95zl(92)) {
        if (index === replacement.length)
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('The Char to be escaped is missing');
        var _unary__edvuaz_0 = index;
        index = _unary__edvuaz_0 + 1 | 0;
        result.w6(charCodeAt(replacement, _unary__edvuaz_0));
      } else if (char === Char$__init__impl__fq95zl(36)) {
        if (index === replacement.length)
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Capturing group index is missing');
        if (charCodeAt(replacement, index) === Char$__init__impl__fq95zl(123)) {
          index = index + 1 | 0;
          var endIndex = readGroupName(replacement, index);
          if (index === endIndex)
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Named capturing group reference should have a non-empty name');
          if (endIndex === replacement.length || !(charCodeAt(replacement, endIndex) === Char$__init__impl__fq95zl(125)))
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0("Named capturing group reference is missing trailing '}'");
          var groupName = substring_0(replacement, index, endIndex);
          var tmp0_safe_receiver = get(match.u9(), groupName);
          var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.v9_1;
          result.v6(tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs);
          index = endIndex + 1 | 0;
        } else {
          var containsArg = charCodeAt(replacement, index);
          if (!(Char$__init__impl__fq95zl(48) <= containsArg ? containsArg <= Char$__init__impl__fq95zl(57) : false))
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Invalid capturing group reference');
          var groups = match.u9();
          var endIndex_0 = readGroupIndex(replacement, index, groups.l());
          var groupIndex = toInt(substring_0(replacement, index, endIndex_0));
          if (groupIndex >= groups.l())
            throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('Group with index ' + groupIndex + ' does not exist');
          var tmp2_safe_receiver = groups.m(groupIndex);
          var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.v9_1;
          result.v6(tmp3_elvis_lhs == null ? '' : tmp3_elvis_lhs);
          index = endIndex_0;
        }
      } else {
        result.w6(char);
      }
    }
    return result.toString();
  }
  function MatchGroup(value) {
    this.v9_1 = value;
  }
  protoOf(MatchGroup).toString = function () {
    return 'MatchGroup(' + 'value=' + this.v9_1 + ')';
  };
  protoOf(MatchGroup).hashCode = function () {
    return getStringHashCode(this.v9_1);
  };
  protoOf(MatchGroup).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MatchGroup))
      return false;
    if (!(this.v9_1 === other.v9_1))
      return false;
    return true;
  };
  function readGroupName(_this__u8e3s4, startIndex) {
    var index = startIndex;
    while (index < _this__u8e3s4.length && !(charCodeAt(_this__u8e3s4, index) === Char$__init__impl__fq95zl(125))) {
      index = index + 1 | 0;
    }
    return index;
  }
  function get(_this__u8e3s4, name) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, MatchNamedGroupCollection) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$_0('Retrieving groups by name is not supported on this platform.');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var namedGroups = tmp;
    return namedGroups.w9(name);
  }
  function readGroupIndex(_this__u8e3s4, startIndex, groupCount) {
    var index = startIndex + 1 | 0;
    var groupIndex = Char$minus_impl_uffpsb(charCodeAt(_this__u8e3s4, startIndex), Char$__init__impl__fq95zl(48));
    $l$loop_0: while (true) {
      var tmp;
      if (index < _this__u8e3s4.length) {
        var containsArg = charCodeAt(_this__u8e3s4, index);
        tmp = Char$__init__impl__fq95zl(48) <= containsArg ? containsArg <= Char$__init__impl__fq95zl(57) : false;
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop_0;
      }
      var newGroupIndex = imul(groupIndex, 10) + Char$minus_impl_uffpsb(charCodeAt(_this__u8e3s4, index), Char$__init__impl__fq95zl(48)) | 0;
      if (0 <= newGroupIndex ? newGroupIndex < groupCount : false) {
        groupIndex = newGroupIndex;
        index = index + 1 | 0;
      } else {
        break $l$loop_0;
      }
    }
    return index;
  }
  function toFlags$lambda(it) {
    return it.t9_1;
  }
  function _no_name_provided_$findNext$o$groups$o$iterator$lambda_q51ilm(this$0) {
    return function (it) {
      return this$0.m(it);
    };
  }
  var _no_name_provided_$static_init_state_6m2dco;
  function _no_name_provided_$static_init_9bznye() {
    var state = _no_name_provided_$static_init_state_6m2dco;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(findNext$1$groupValues$1);
    }
    _no_name_provided_$static_init_state_6m2dco = 0;
  }
  function _no_name_provided_$hasOwnPrototypeProperty_q39zv4($this, o, name) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Object.prototype.hasOwnProperty.call(o, name);
  }
  function _no_name_provided_$advanceToNextCharacter_i4nswc($this, index) {
    if (index < get_lastIndex_1($this.fa_1)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var code1 = $this.fa_1.charCodeAt(index);
      if (55296 <= code1 ? code1 <= 56319 : false) {
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        var code2 = $this.fa_1.charCodeAt(index + 1 | 0);
        if (56320 <= code2 ? code2 <= 57343 : false) {
          return index + 2 | 0;
        }
      }
    }
    return index + 1 | 0;
  }
  function findNext$1$groups$1($match, this$0) {
    this.x9_1 = $match;
    this.y9_1 = this$0;
    AbstractCollection.call(this);
  }
  protoOf(findNext$1$groups$1).l = function () {
    return this.x9_1.length;
  };
  protoOf(findNext$1$groups$1).i = function () {
    var tmp = asSequence(get_indices(this));
    return map(tmp, _no_name_provided_$findNext$o$groups$o$iterator$lambda_q51ilm(this)).i();
  };
  protoOf(findNext$1$groups$1).m = function (index) {
    // Inline function 'kotlin.js.get' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_safe_receiver = this.x9_1[index];
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = new MatchGroup(tmp0_safe_receiver);
    }
    return tmp;
  };
  protoOf(findNext$1$groups$1).w9 = function (name) {
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_elvis_lhs = this.x9_1.groups;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Capturing group with name {' + name + '} does not exist. No named capturing group was defined in Regex');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var groups = tmp;
    if (!_no_name_provided_$hasOwnPrototypeProperty_q39zv4(this.y9_1, groups, name))
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Capturing group with name {' + name + '} does not exist');
    var value = groups[name];
    var tmp_0;
    if (value == undefined) {
      tmp_0 = null;
    } else {
      var tmp_1 = ensureNotNull(value);
      tmp_0 = new MatchGroup(typeof tmp_1 === 'string' ? tmp_1 : THROW_CCE());
    }
    return tmp_0;
  };
  function findNext$1$groupValues$1($match) {
    _no_name_provided_$static_init_9bznye();
    this.ga_1 = $match;
    AbstractList.call(this);
  }
  protoOf(findNext$1$groupValues$1).l = function () {
    return this.ga_1.length;
  };
  protoOf(findNext$1$groupValues$1).m = function (index) {
    // Inline function 'kotlin.js.get' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_elvis_lhs = this.ga_1[index];
    return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
  };
  function findNext$1($range, $match, $nextPattern, $input) {
    this.ca_1 = $range;
    this.da_1 = $match;
    this.ea_1 = $nextPattern;
    this.fa_1 = $input;
    this.z9_1 = $range;
    this.aa_1 = new findNext$1$groups$1($match, this);
    this.ba_1 = null;
  }
  protoOf(findNext$1).l9 = function () {
    return this.z9_1;
  };
  protoOf(findNext$1).x = function () {
    // Inline function 'kotlin.js.get' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = this.da_1[0];
    return ensureNotNull(tmp$ret$0);
  };
  protoOf(findNext$1).u9 = function () {
    return this.aa_1;
  };
  protoOf(findNext$1).ha = function () {
    if (this.ba_1 == null) {
      this.ba_1 = new findNext$1$groupValues$1(this.da_1);
    }
    return ensureNotNull(this.ba_1);
  };
  protoOf(findNext$1).k = function () {
    return findNext(this.ea_1, this.fa_1, this.ca_1.s() ? _no_name_provided_$advanceToNextCharacter_i4nswc(this, this.ca_1.p9()) : this.ca_1.q9() + 1 | 0, this.ea_1);
  };
  var STRING_CASE_INSENSITIVE_ORDER;
  function substring(_this__u8e3s4, startIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex);
  }
  function substring_0(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex, endIndex);
  }
  function compareTo_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    _init_properties_stringJs_kt__bg7zye();
    if (ignoreCase) {
      var n1 = _this__u8e3s4.length;
      var n2 = other.length;
      // Inline function 'kotlin.comparisons.minOf' call
      var min = Math.min(n1, n2);
      if (min === 0)
        return n1 - n2 | 0;
      var inductionVariable = 0;
      if (inductionVariable < min)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var thisChar = charCodeAt(_this__u8e3s4, index);
          var otherChar = charCodeAt(other, index);
          if (!(thisChar === otherChar)) {
            thisChar = uppercaseChar(thisChar);
            otherChar = uppercaseChar(otherChar);
            if (!(thisChar === otherChar)) {
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_0 = thisChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$2 = toString(this_0).toLowerCase();
              thisChar = charCodeAt(tmp$ret$2, 0);
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_1 = otherChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$6 = toString(this_1).toLowerCase();
              otherChar = charCodeAt(tmp$ret$6, 0);
              if (!(thisChar === otherChar)) {
                return Char$compareTo_impl_dm7mnv(thisChar, otherChar);
              }
            }
          }
        }
         while (inductionVariable < min);
      return n1 - n2 | 0;
    } else {
      return compareTo(_this__u8e3s4, other);
    }
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.ia_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).ja = function (a, b) {
    return this.ia_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.ja(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).g2 = function () {
    return this.ia_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, Comparator)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.g2(), other.g2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode_0(this.g2());
  };
  function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
    _init_properties_stringJs_kt__bg7zye();
    return compareTo_0(a, b, true);
  }
  var properties_initialized_stringJs_kt_nta8o4;
  function _init_properties_stringJs_kt__bg7zye() {
    var state = properties_initialized_stringJs_kt_nta8o4;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_stringJs_kt_nta8o4 = 0;
    try {
      var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
      STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
    } catch ($p) {
      var reason = $p;
      properties_initialized_stringJs_kt_nta8o4 = 2;
      staticInitializationFailure(reason);
    }
  }
  function startsWith(_this__u8e3s4, prefix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (!ignoreCase) {
      // Inline function 'kotlin.text.nativeStartsWith' call
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.startsWith(prefix, 0);
    } else
      return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
  }
  function replace(_this__u8e3s4, oldValue, newValue, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp2 = new RegExp(Regex$Companion$getInstance().y8(oldValue), ignoreCase ? 'gui' : 'gu');
    // Inline function 'kotlin.text.nativeReplace' call
    var replacement = Regex$Companion$getInstance().z8(newValue);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.replace(tmp2, replacement);
  }
  function repeat(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = "Count 'n' must be non-negative, but was " + n + '.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    switch (n) {
      case 0:
        var tmp = '';
        break;
      case 1:
        tmp = toString_1(_this__u8e3s4);
        break;
      default:
        var result = '';
        // Inline function 'kotlin.text.isEmpty' call

        if (!(charSequenceLength(_this__u8e3s4) === 0)) {
          var s = toString_1(_this__u8e3s4);
          var count = n;
          $l$loop: while (true) {
            if ((count & 1) === 1) {
              result = result + s;
            }
            count = count >>> 1 | 0;
            if (count === 0) {
              break $l$loop;
            }
            s = s + s;
          }
        }

        return result;
    }
    return tmp;
  }
  function replace_0(_this__u8e3s4, oldChar, newChar, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp2 = new RegExp(Regex$Companion$getInstance().y8(toString(oldChar)), ignoreCase ? 'gui' : 'gu');
    // Inline function 'kotlin.text.nativeReplace' call
    var replacement = toString(newChar);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.replace(tmp2, replacement);
  }
  function endsWith(_this__u8e3s4, suffix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (!ignoreCase) {
      // Inline function 'kotlin.text.nativeEndsWith' call
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.endsWith(suffix);
    } else
      return regionMatches(_this__u8e3s4, _this__u8e3s4.length - suffix.length | 0, suffix, 0, suffix.length, ignoreCase);
  }
  function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
  }
  function AbstractCollection$AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).t = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.s();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.i();
      while (_iterator__ex2g4s.j()) {
        var element_0 = _iterator__ex2g4s.k();
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).o1 = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.s();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (!this.t(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).s = function () {
    return this.l() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  var AbstractList$SubList$static_init_state;
  function AbstractList$SubList$static_init() {
    var state = AbstractList$SubList$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractList$SubList);
    }
    AbstractList$SubList$static_init_state = 0;
  }
  var AbstractList$Companion$instance;
  function AbstractList$SubList(list, fromIndex, toIndex) {
    AbstractList$SubList$static_init();
    AbstractList.call(this);
    this.ka_1 = list;
    this.la_1 = fromIndex;
    this.ma_1 = 0;
    AbstractList$Companion$instance.m2(this.la_1, toIndex, this.ka_1.l());
    this.ma_1 = toIndex - this.la_1 | 0;
  }
  protoOf(AbstractList$SubList).m = function (index) {
    AbstractList$Companion$instance.m3(index, this.ma_1);
    return this.ka_1.m(this.la_1 + index | 0);
  };
  protoOf(AbstractList$SubList).l = function () {
    return this.ma_1;
  };
  protoOf(AbstractList$SubList).q1 = function (fromIndex, toIndex) {
    AbstractList$Companion$instance.m2(fromIndex, toIndex, this.ma_1);
    return new AbstractList$SubList(this.ka_1, this.la_1 + fromIndex | 0, this.la_1 + toIndex | 0);
  };
  function AbstractList$IteratorImpl($outer) {
    this.oa_1 = $outer;
    this.na_1 = 0;
  }
  protoOf(AbstractList$IteratorImpl).j = function () {
    return this.na_1 < this.oa_1.l();
  };
  protoOf(AbstractList$IteratorImpl).k = function () {
    if (!this.j())
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.na_1;
    this.na_1 = _unary__edvuaz + 1 | 0;
    return this.oa_1.m(_unary__edvuaz);
  };
  function AbstractList$ListIteratorImpl($outer, index) {
    this.ra_1 = $outer;
    AbstractList$IteratorImpl.call(this, $outer);
    AbstractList$Companion$instance.e3(index, this.ra_1.l());
    this.na_1 = index;
  }
  protoOf(AbstractList$ListIteratorImpl).f3 = function () {
    return this.na_1 > 0;
  };
  protoOf(AbstractList$ListIteratorImpl).g3 = function () {
    if (!this.f3())
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    this.na_1 = this.na_1 - 1 | 0;
    return this.ra_1.m(this.na_1);
  };
  function AbstractList$Companion() {
    this.l2_1 = 2147483639;
  }
  protoOf(AbstractList$Companion).m3 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(AbstractList$Companion).e3 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(AbstractList$Companion).m2 = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  protoOf(AbstractList$Companion).u8 = function (startIndex, endIndex, size) {
    if (startIndex < 0 || endIndex > size) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('startIndex: ' + startIndex + ', endIndex: ' + endIndex + ', size: ' + size);
    }
    if (startIndex > endIndex) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('startIndex: ' + startIndex + ' > endIndex: ' + endIndex);
    }
  };
  protoOf(AbstractList$Companion).u5 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(AbstractList$Companion).o3 = function (c) {
    var hashCode = 1;
    var _iterator__ex2g4s = c.i();
    while (_iterator__ex2g4s.j()) {
      var e = _iterator__ex2g4s.k();
      var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
      hashCode = imul(31, hashCode) + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(AbstractList$Companion).n3 = function (c, other) {
    if (!(c.l() === other.l()))
      return false;
    var otherIterator = other.i();
    var _iterator__ex2g4s = c.i();
    while (_iterator__ex2g4s.j()) {
      var elem = _iterator__ex2g4s.k();
      var elemOther = otherIterator.k();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  function AbstractList() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractList).i = function () {
    return new AbstractList$IteratorImpl(this);
  };
  protoOf(AbstractList).p1 = function (element) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.i();
      while (_iterator__ex2g4s.j()) {
        var item = _iterator__ex2g4s.k();
        if (equals(item, element)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractList).q = function (index) {
    return new AbstractList$ListIteratorImpl(this, index);
  };
  protoOf(AbstractList).q1 = function (fromIndex, toIndex) {
    return new AbstractList$SubList(this, fromIndex, toIndex);
  };
  protoOf(AbstractList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) && isInterface(other, KtList)))
      return false;
    return AbstractList$Companion$instance.n3(this, other);
  };
  protoOf(AbstractList).hashCode = function () {
    return AbstractList$Companion$instance.o3(this);
  };
  var AbstractMap$Companion$instance;
  function AbstractMap$keys$1$iterator$1($entryIterator) {
    this.sa_1 = $entryIterator;
  }
  protoOf(AbstractMap$keys$1$iterator$1).j = function () {
    return this.sa_1.j();
  };
  protoOf(AbstractMap$keys$1$iterator$1).k = function () {
    return this.sa_1.k().w();
  };
  function AbstractMap$values$1$iterator$1($entryIterator) {
    this.ta_1 = $entryIterator;
  }
  protoOf(AbstractMap$values$1$iterator$1).j = function () {
    return this.ta_1.j();
  };
  protoOf(AbstractMap$values$1$iterator$1).k = function () {
    return this.ta_1.k().x();
  };
  function AbstractMap$toString($this, entry) {
    return AbstractMap$toString_0($this, entry.w()) + '=' + AbstractMap$toString_0($this, entry.x());
  }
  function AbstractMap$toString_0($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function AbstractMap$implFindEntry($this, key) {
    var tmp0 = $this.v();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (equals(element.w(), key)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  }
  function AbstractMap$Companion() {
  }
  function AbstractMap$keys$1(this$0) {
    this.ua_1 = this$0;
    AbstractSet.call(this);
  }
  protoOf(AbstractMap$keys$1).l4 = function (element) {
    return this.ua_1.r1(element);
  };
  protoOf(AbstractMap$keys$1).t = function (element) {
    if (!true)
      return false;
    return this.l4(element);
  };
  protoOf(AbstractMap$keys$1).i = function () {
    var entryIterator = this.ua_1.v().i();
    return new AbstractMap$keys$1$iterator$1(entryIterator);
  };
  protoOf(AbstractMap$keys$1).l = function () {
    return this.ua_1.l();
  };
  function AbstractMap$AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return AbstractMap$toString(this$0, it);
    };
  }
  function AbstractMap$values$1(this$0) {
    this.va_1 = this$0;
    AbstractCollection.call(this);
  }
  protoOf(AbstractMap$values$1).r4 = function (element) {
    return this.va_1.s1(element);
  };
  protoOf(AbstractMap$values$1).t = function (element) {
    if (!true)
      return false;
    return this.r4(element);
  };
  protoOf(AbstractMap$values$1).i = function () {
    var entryIterator = this.va_1.v().i();
    return new AbstractMap$values$1$iterator$1(entryIterator);
  };
  protoOf(AbstractMap$values$1).l = function () {
    return this.va_1.l();
  };
  function AbstractMap() {
    this.x3_1 = null;
    this.y3_1 = null;
  }
  protoOf(AbstractMap).r1 = function (key) {
    return !(AbstractMap$implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).s1 = function (value) {
    var tmp0 = this.v();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.s();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (equals(element.x(), value)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).z3 = function (entry) {
    if (!(!(entry == null) && isInterface(entry, Map$Entry)))
      return false;
    var key = entry.w();
    var value = entry.x();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).t1(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).r1(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) && isInterface(other, KtMap)))
      return false;
    if (!(this.l() === other.l()))
      return false;
    var tmp0 = other.v();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.s();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (!this.z3(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).t1 = function (key) {
    var tmp0_safe_receiver = AbstractMap$implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.x();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode_0(this.v());
  };
  protoOf(AbstractMap).s = function () {
    return this.l() === 0;
  };
  protoOf(AbstractMap).l = function () {
    return this.v().l();
  };
  protoOf(AbstractMap).u1 = function () {
    if (this.x3_1 == null) {
      this.x3_1 = new AbstractMap$keys$1(this);
    }
    return ensureNotNull(this.x3_1);
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.v();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$AbstractMap$toString$lambda(this));
  };
  protoOf(AbstractMap).v1 = function () {
    if (this.y3_1 == null) {
      this.y3_1 = new AbstractMap$values$1(this);
    }
    return ensureNotNull(this.y3_1);
  };
  var AbstractSet$Companion$instance;
  function AbstractSet$Companion() {
  }
  protoOf(AbstractSet$Companion).b4 = function (c) {
    var hashCode = 0;
    var _iterator__ex2g4s = c.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
      hashCode = hashCode + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(AbstractSet$Companion).a4 = function (c, other) {
    if (!(c.l() === other.l()))
      return false;
    return c.o1(other);
  };
  function AbstractSet() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) && isInterface(other, KtSet)))
      return false;
    return AbstractSet$Companion$instance.a4(this, other);
  };
  protoOf(AbstractSet).hashCode = function () {
    return AbstractSet$Companion$instance.b4(this);
  };
  var ArrayDeque$Companion$instance;
  function ArrayDeque$Companion$getInstance() {
    ArrayDeque$static_init();
    return ArrayDeque$Companion$instance;
  }
  var ArrayDeque$static_init_state;
  function ArrayDeque$static_init() {
    var state = ArrayDeque$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ArrayDeque);
    }
    ArrayDeque$static_init_state = 0;
    try {
      if (ArrayDeque$Companion$instance == null)
        new ArrayDeque$Companion();
    } catch ($p) {
      var reason = $p;
      ArrayDeque$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ArrayDeque$ArrayDeque_init_$Init$($this) {
    ArrayDeque$static_init();
    AbstractMutableList.call($this);
    ArrayDeque.call($this);
    $this.ya_1 = ArrayDeque$Companion$getInstance().ab_1;
    return $this;
  }
  function ArrayDeque$ArrayDeque_init_$Create$() {
    return ArrayDeque$ArrayDeque_init_$Init$(objectCreate(protoOf(ArrayDeque)));
  }
  function ArrayDeque$ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw IllegalStateException$IllegalStateException_init_$Create$_0('Deque is too big.');
    if (minCapacity <= $this.ya_1.length)
      return Unit$instance;
    if ($this.ya_1 === ArrayDeque$Companion$getInstance().ab_1) {
      // Inline function 'kotlin.arrayOfNulls' call
      var size = coerceAtLeast(minCapacity, 10);
      $this.ya_1 = Array(size);
      return Unit$instance;
    }
    var newCapacity = AbstractList$Companion$instance.u5($this.ya_1.length, minCapacity);
    ArrayDeque$copyElements($this, newCapacity);
  }
  function ArrayDeque$copyElements($this, newCapacity) {
    // Inline function 'kotlin.arrayOfNulls' call
    var newElements = Array(newCapacity);
    var tmp0 = $this.ya_1;
    var tmp6 = $this.xa_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = $this.ya_1.length;
    arrayCopy(tmp0, newElements, 0, tmp6, endIndex);
    var tmp0_0 = $this.ya_1;
    var tmp4 = $this.ya_1.length - $this.xa_1 | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex_0 = $this.xa_1;
    arrayCopy(tmp0_0, newElements, tmp4, 0, endIndex_0);
    $this.xa_1 = 0;
    $this.ya_1 = newElements;
  }
  function ArrayDeque$positiveMod($this, index) {
    return index >= $this.ya_1.length ? index - $this.ya_1.length | 0 : index;
  }
  function ArrayDeque$negativeMod($this, index) {
    return index < 0 ? index + $this.ya_1.length | 0 : index;
  }
  function ArrayDeque$incremented($this, index) {
    return index === get_lastIndex($this.ya_1) ? 0 : index + 1 | 0;
  }
  function ArrayDeque$decremented($this, index) {
    return index === 0 ? get_lastIndex($this.ya_1) : index - 1 | 0;
  }
  function ArrayDeque$copyCollectionElements($this, internalIndex, elements) {
    var iterator = elements.i();
    var inductionVariable = internalIndex;
    var last = $this.ya_1.length;
    if (inductionVariable < last)
      $l$loop: do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!iterator.j())
          break $l$loop;
        $this.ya_1[index] = iterator.k();
      }
       while (inductionVariable < last);
    var inductionVariable_0 = 0;
    var last_0 = $this.xa_1;
    if (inductionVariable_0 < last_0)
      $l$loop_0: do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (!iterator.j())
          break $l$loop_0;
        $this.ya_1[index_0] = iterator.k();
      }
       while (inductionVariable_0 < last_0);
    $this.za_1 = $this.za_1 + elements.l() | 0;
  }
  function ArrayDeque$registerModification($this) {
    $this.y2_1 = $this.y2_1 + 1 | 0;
  }
  function ArrayDeque$Companion() {
    ArrayDeque$Companion$instance = this;
    // Inline function 'kotlin.emptyArray' call
    this.ab_1 = [];
    this.bb_1 = 10;
  }
  protoOf(ArrayDeque).l = function () {
    return this.za_1;
  };
  protoOf(ArrayDeque).s = function () {
    return this.za_1 === 0;
  };
  protoOf(ArrayDeque).cb = function (element) {
    ArrayDeque$registerModification(this);
    ArrayDeque$ensureCapacity(this, this.za_1 + 1 | 0);
    this.xa_1 = ArrayDeque$decremented(this, this.xa_1);
    this.ya_1[this.xa_1] = element;
    this.za_1 = this.za_1 + 1 | 0;
  };
  protoOf(ArrayDeque).db = function (element) {
    ArrayDeque$registerModification(this);
    ArrayDeque$ensureCapacity(this, this.za_1 + 1 | 0);
    var tmp = this.ya_1;
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.za_1;
    tmp[ArrayDeque$positiveMod(this, this.xa_1 + index | 0)] = element;
    this.za_1 = this.za_1 + 1 | 0;
  };
  protoOf(ArrayDeque).eb = function () {
    if (this.s())
      throw NoSuchElementException$NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
    ArrayDeque$registerModification(this);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var internalIndex = this.xa_1;
    var element = this.ya_1[internalIndex];
    this.ya_1[this.xa_1] = null;
    this.xa_1 = ArrayDeque$incremented(this, this.xa_1);
    this.za_1 = this.za_1 - 1 | 0;
    return element;
  };
  protoOf(ArrayDeque).fb = function () {
    if (this.s())
      throw NoSuchElementException$NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
    ArrayDeque$registerModification(this);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = get_lastIndex_0(this);
    var internalLastIndex = ArrayDeque$positiveMod(this, this.xa_1 + index | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var element = this.ya_1[internalLastIndex];
    this.ya_1[internalLastIndex] = null;
    this.za_1 = this.za_1 - 1 | 0;
    return element;
  };
  protoOf(ArrayDeque).gb = function () {
    return this.s() ? null : this.fb();
  };
  protoOf(ArrayDeque).h = function (element) {
    this.db(element);
    return true;
  };
  protoOf(ArrayDeque).l3 = function (index, element) {
    AbstractList$Companion$instance.e3(index, this.za_1);
    if (index === this.za_1) {
      this.db(element);
      return Unit$instance;
    } else if (index === 0) {
      this.cb(element);
      return Unit$instance;
    }
    ArrayDeque$registerModification(this);
    ArrayDeque$ensureCapacity(this, this.za_1 + 1 | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var internalIndex = ArrayDeque$positiveMod(this, this.xa_1 + index | 0);
    if (index < (this.za_1 + 1 | 0) >> 1) {
      var decrementedInternalIndex = ArrayDeque$decremented(this, internalIndex);
      var decrementedHead = ArrayDeque$decremented(this, this.xa_1);
      if (decrementedInternalIndex >= this.xa_1) {
        this.ya_1[decrementedHead] = this.ya_1[this.xa_1];
        var tmp0 = this.ya_1;
        var tmp2 = this.ya_1;
        var tmp4 = this.xa_1;
        var tmp6 = this.xa_1 + 1 | 0;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex = decrementedInternalIndex + 1 | 0;
        arrayCopy(tmp0, tmp2, tmp4, tmp6, endIndex);
      } else {
        var tmp0_0 = this.ya_1;
        var tmp2_0 = this.ya_1;
        var tmp4_0 = this.xa_1 - 1 | 0;
        var tmp6_0 = this.xa_1;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_0 = this.ya_1.length;
        arrayCopy(tmp0_0, tmp2_0, tmp4_0, tmp6_0, endIndex_0);
        this.ya_1[this.ya_1.length - 1 | 0] = this.ya_1[0];
        var tmp0_1 = this.ya_1;
        var tmp2_1 = this.ya_1;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_1 = decrementedInternalIndex + 1 | 0;
        arrayCopy(tmp0_1, tmp2_1, 0, 1, endIndex_1);
      }
      this.ya_1[decrementedInternalIndex] = element;
      this.xa_1 = decrementedHead;
    } else {
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index_0 = this.za_1;
      var tail = ArrayDeque$positiveMod(this, this.xa_1 + index_0 | 0);
      if (internalIndex < tail) {
        var tmp0_2 = this.ya_1;
        var tmp2_2 = this.ya_1;
        // Inline function 'kotlin.collections.copyInto' call
        var destinationOffset = internalIndex + 1 | 0;
        arrayCopy(tmp0_2, tmp2_2, destinationOffset, internalIndex, tail);
      } else {
        var tmp0_3 = this.ya_1;
        // Inline function 'kotlin.collections.copyInto' call
        var destination = this.ya_1;
        arrayCopy(tmp0_3, destination, 1, 0, tail);
        this.ya_1[0] = this.ya_1[this.ya_1.length - 1 | 0];
        var tmp0_4 = this.ya_1;
        var tmp2_3 = this.ya_1;
        var tmp4_1 = internalIndex + 1 | 0;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_2 = this.ya_1.length - 1 | 0;
        arrayCopy(tmp0_4, tmp2_3, tmp4_1, internalIndex, endIndex_2);
      }
      this.ya_1[internalIndex] = element;
    }
    this.za_1 = this.za_1 + 1 | 0;
  };
  protoOf(ArrayDeque).r = function (elements) {
    if (elements.s())
      return false;
    ArrayDeque$registerModification(this);
    ArrayDeque$ensureCapacity(this, this.za_1 + elements.l() | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.za_1;
    var tmp$ret$0 = ArrayDeque$positiveMod(this, this.xa_1 + index | 0);
    ArrayDeque$copyCollectionElements(this, tmp$ret$0, elements);
    return true;
  };
  protoOf(ArrayDeque).m = function (index) {
    AbstractList$Companion$instance.m3(index, this.za_1);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var internalIndex = ArrayDeque$positiveMod(this, this.xa_1 + index | 0);
    return this.ya_1[internalIndex];
  };
  protoOf(ArrayDeque).n2 = function (index, element) {
    AbstractList$Companion$instance.m3(index, this.za_1);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var internalIndex = ArrayDeque$positiveMod(this, this.xa_1 + index | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var oldElement = this.ya_1[internalIndex];
    this.ya_1[internalIndex] = element;
    return oldElement;
  };
  protoOf(ArrayDeque).t = function (element) {
    return !(this.p1(element) === -1);
  };
  protoOf(ArrayDeque).p1 = function (element) {
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.za_1;
    var tail = ArrayDeque$positiveMod(this, this.xa_1 + index | 0);
    if (this.xa_1 < tail) {
      var inductionVariable = this.xa_1;
      if (inductionVariable < tail)
        do {
          var index_0 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (equals(element, this.ya_1[index_0]))
            return index_0 - this.xa_1 | 0;
        }
         while (inductionVariable < tail);
    } else {
      var tmp;
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!this.s()) {
        tmp = this.xa_1 >= tail;
      } else {
        tmp = false;
      }
      if (tmp) {
        var inductionVariable_0 = this.xa_1;
        var last = this.ya_1.length;
        if (inductionVariable_0 < last)
          do {
            var index_1 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals(element, this.ya_1[index_1]))
              return index_1 - this.xa_1 | 0;
          }
           while (inductionVariable_0 < last);
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < tail)
          do {
            var index_2 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            if (equals(element, this.ya_1[index_2]))
              return (index_2 + this.ya_1.length | 0) - this.xa_1 | 0;
          }
           while (inductionVariable_1 < tail);
      }
    }
    return -1;
  };
  protoOf(ArrayDeque).z2 = function (index) {
    AbstractList$Companion$instance.m3(index, this.za_1);
    if (index === get_lastIndex_0(this)) {
      return this.fb();
    } else if (index === 0) {
      return this.eb();
    }
    ArrayDeque$registerModification(this);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var internalIndex = ArrayDeque$positiveMod(this, this.xa_1 + index | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var element = this.ya_1[internalIndex];
    if (index < this.za_1 >> 1) {
      if (internalIndex >= this.xa_1) {
        var tmp0 = this.ya_1;
        var tmp2 = this.ya_1;
        var tmp4 = this.xa_1 + 1 | 0;
        // Inline function 'kotlin.collections.copyInto' call
        var startIndex = this.xa_1;
        arrayCopy(tmp0, tmp2, tmp4, startIndex, internalIndex);
      } else {
        var tmp0_0 = this.ya_1;
        // Inline function 'kotlin.collections.copyInto' call
        var destination = this.ya_1;
        arrayCopy(tmp0_0, destination, 1, 0, internalIndex);
        this.ya_1[0] = this.ya_1[this.ya_1.length - 1 | 0];
        var tmp0_1 = this.ya_1;
        var tmp2_0 = this.ya_1;
        var tmp4_0 = this.xa_1 + 1 | 0;
        var tmp6 = this.xa_1;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex = this.ya_1.length - 1 | 0;
        arrayCopy(tmp0_1, tmp2_0, tmp4_0, tmp6, endIndex);
      }
      this.ya_1[this.xa_1] = null;
      this.xa_1 = ArrayDeque$incremented(this, this.xa_1);
    } else {
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index_0 = get_lastIndex_0(this);
      var internalLastIndex = ArrayDeque$positiveMod(this, this.xa_1 + index_0 | 0);
      if (internalIndex <= internalLastIndex) {
        var tmp0_2 = this.ya_1;
        var tmp2_1 = this.ya_1;
        var tmp6_0 = internalIndex + 1 | 0;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_0 = internalLastIndex + 1 | 0;
        arrayCopy(tmp0_2, tmp2_1, internalIndex, tmp6_0, endIndex_0);
      } else {
        var tmp0_3 = this.ya_1;
        var tmp2_2 = this.ya_1;
        var tmp6_1 = internalIndex + 1 | 0;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_1 = this.ya_1.length;
        arrayCopy(tmp0_3, tmp2_2, internalIndex, tmp6_1, endIndex_1);
        this.ya_1[this.ya_1.length - 1 | 0] = this.ya_1[0];
        var tmp0_4 = this.ya_1;
        var tmp2_3 = this.ya_1;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_2 = internalLastIndex + 1 | 0;
        arrayCopy(tmp0_4, tmp2_3, 0, 1, endIndex_2);
      }
      this.ya_1[internalLastIndex] = null;
    }
    this.za_1 = this.za_1 - 1 | 0;
    return element;
  };
  protoOf(ArrayDeque).t2 = function (elements) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.ArrayDeque.filterInPlace' call
      var tmp;
      if (this.s()) {
        tmp = true;
      } else {
        // Inline function 'kotlin.collections.isEmpty' call
        tmp = this.ya_1.length === 0;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block;
      }
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index = this.za_1;
      var tail = ArrayDeque$positiveMod(this, this.xa_1 + index | 0);
      var newTail = this.xa_1;
      var modified = false;
      if (this.xa_1 < tail) {
        var inductionVariable = this.xa_1;
        if (inductionVariable < tail)
          do {
            var index_0 = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var element = this.ya_1[index_0];
            if (!elements.t(element)) {
              var tmp_0 = this.ya_1;
              var _unary__edvuaz = newTail;
              newTail = _unary__edvuaz + 1 | 0;
              tmp_0[_unary__edvuaz] = element;
            } else {
              modified = true;
            }
          }
           while (inductionVariable < tail);
        fill(this.ya_1, null, newTail, tail);
      } else {
        var inductionVariable_0 = this.xa_1;
        var last = this.ya_1.length;
        if (inductionVariable_0 < last)
          do {
            var index_1 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var element_0 = this.ya_1[index_1];
            this.ya_1[index_1] = null;
            if (!elements.t(element_0)) {
              var tmp_1 = this.ya_1;
              var _unary__edvuaz_0 = newTail;
              newTail = _unary__edvuaz_0 + 1 | 0;
              tmp_1[_unary__edvuaz_0] = element_0;
            } else {
              modified = true;
            }
          }
           while (inductionVariable_0 < last);
        newTail = ArrayDeque$positiveMod(this, newTail);
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < tail)
          do {
            var index_2 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var element_1 = this.ya_1[index_2];
            this.ya_1[index_2] = null;
            if (!elements.t(element_1)) {
              this.ya_1[newTail] = element_1;
              newTail = ArrayDeque$incremented(this, newTail);
            } else {
              modified = true;
            }
          }
           while (inductionVariable_1 < tail);
      }
      if (modified) {
        ArrayDeque$registerModification(this);
        this.za_1 = ArrayDeque$negativeMod(this, newTail - this.xa_1 | 0);
      }
      tmp$ret$0 = modified;
    }
    return tmp$ret$0;
  };
  protoOf(ArrayDeque).hb = function (array) {
    var tmp = array.length >= this.za_1 ? array : arrayOfNulls(array, this.za_1);
    var dest = isArray(tmp) ? tmp : THROW_CCE();
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.za_1;
    var tail = ArrayDeque$positiveMod(this, this.xa_1 + index | 0);
    if (this.xa_1 < tail) {
      var tmp0 = this.ya_1;
      // Inline function 'kotlin.collections.copyInto' call
      var startIndex = this.xa_1;
      arrayCopy(tmp0, dest, 0, startIndex, tail);
    } else {
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!this.s()) {
        var tmp0_0 = this.ya_1;
        var tmp6 = this.xa_1;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex = this.ya_1.length;
        arrayCopy(tmp0_0, dest, 0, tmp6, endIndex);
        var tmp0_1 = this.ya_1;
        // Inline function 'kotlin.collections.copyInto' call
        var destinationOffset = this.ya_1.length - this.xa_1 | 0;
        arrayCopy(tmp0_1, dest, destinationOffset, 0, tail);
      }
    }
    var tmp_0 = terminateCollectionToArray(this.za_1, dest);
    return isArray(tmp_0) ? tmp_0 : THROW_CCE();
  };
  protoOf(ArrayDeque).e4 = function () {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.za_1;
    var tmp$ret$0 = Array(size);
    return this.hb(tmp$ret$0);
  };
  protoOf(ArrayDeque).toArray = function () {
    return this.e4();
  };
  function ArrayDeque() {
    ArrayDeque$Companion$getInstance();
    ArrayDeque$static_init();
    this.xa_1 = 0;
    this.za_1 = 0;
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return _this__u8e3s4.l() - 1 | 0;
  }
  function throwIndexOverflow() {
    throw ArithmeticException$ArithmeticException_init_$Create$_0('Index overflow has happened.');
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.s()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.l();
    var destination = Array(size);
    var iterator = collection.i();
    var index = 0;
    while (iterator.j()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.k();
    }
    return destination;
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function emptyList() {
    return EmptyList$getInstance();
  }
  function listOfNotNull(elements) {
    return filterNotNull(elements);
  }
  function get_indices(_this__u8e3s4) {
    return numberRangeToNumber(0, _this__u8e3s4.l() - 1 | 0);
  }
  function listOfNotNull_0(element) {
    return !(element == null) ? listOf(element) : emptyList();
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.l()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.m(0));
      default:
        return _this__u8e3s4;
    }
  }
  var EmptyList$instance;
  function EmptyList$getInstance() {
    if (EmptyList$instance == null)
      new EmptyList();
    return EmptyList$instance;
  }
  function EmptyList() {
    EmptyList$instance = this;
    this.ib_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, KtList)) {
      tmp = other.s();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).l = function () {
    return 0;
  };
  protoOf(EmptyList).s = function () {
    return true;
  };
  protoOf(EmptyList).jb = function (element) {
    return false;
  };
  protoOf(EmptyList).t = function (element) {
    if (!false)
      return false;
    var tmp = ensureNotNull(element);
    var tmp_0;
    if (false) {
      tmp_0 = tmp;
    } else {
      tmp_0 = THROW_CCE();
    }
    return this.jb(tmp_0);
  };
  protoOf(EmptyList).m = function (index) {
    throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).kb = function (element) {
    return -1;
  };
  protoOf(EmptyList).p1 = function (element) {
    if (!false)
      return -1;
    var tmp = ensureNotNull(element);
    var tmp_0;
    if (false) {
      tmp_0 = tmp;
    } else {
      tmp_0 = THROW_CCE();
    }
    return this.kb(tmp_0);
  };
  protoOf(EmptyList).i = function () {
    return EmptyIterator$instance;
  };
  protoOf(EmptyList).q = function (index) {
    if (!(index === 0))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
    return EmptyIterator$instance;
  };
  protoOf(EmptyList).q1 = function (fromIndex, toIndex) {
    if (fromIndex === 0 && toIndex === 0)
      return this;
    throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex);
  };
  var EmptyIterator$instance;
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).j = function () {
    return false;
  };
  protoOf(EmptyIterator).f3 = function () {
    return false;
  };
  protoOf(EmptyIterator).k = function () {
    throw NoSuchElementException$NoSuchElementException_init_$Create$();
  };
  protoOf(EmptyIterator).g3 = function () {
    throw NoSuchElementException$NoSuchElementException_init_$Create$();
  };
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.l();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function emptyMap() {
    var tmp = EmptyMap$getInstance();
    return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
  }
  function toMap(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      switch (_this__u8e3s4.l()) {
        case 0:
          var tmp = emptyMap();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.m(0);
          } else {
            tmp_0 = _this__u8e3s4.i().k();
          }

          tmp = mapOf(tmp_0);
          break;
        default:
          tmp = toMap_0(_this__u8e3s4, LinkedHashMap$LinkedHashMap_init_$Create$_0(mapCapacity(_this__u8e3s4.l())));
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyMap(toMap_0(_this__u8e3s4, LinkedHashMap$LinkedHashMap_init_$Create$()));
  }
  function plus_1(_this__u8e3s4, pair) {
    var tmp;
    if (_this__u8e3s4.s()) {
      tmp = mapOf(pair);
    } else {
      // Inline function 'kotlin.apply' call
      var this_0 = LinkedHashMap$LinkedHashMap_init_$Create$_1(_this__u8e3s4);
      this_0.v3(pair.lb_1, pair.mb_1);
      tmp = this_0;
    }
    return tmp;
  }
  function minus_0(_this__u8e3s4, key) {
    // Inline function 'kotlin.apply' call
    var this_0 = toMutableMap(_this__u8e3s4);
    // Inline function 'kotlin.collections.minusAssign' call
    this_0.w3(key);
    return optimizeReadOnlyMap(this_0);
  }
  function minus_1(_this__u8e3s4, keys) {
    // Inline function 'kotlin.apply' call
    var this_0 = toMutableMap(_this__u8e3s4);
    // Inline function 'kotlin.collections.minusAssign' call
    removeAll_1(this_0.u1(), keys);
    return optimizeReadOnlyMap(this_0);
  }
  function mapOf_0(pairs) {
    return pairs.length > 0 ? toMap_1(pairs, LinkedHashMap$LinkedHashMap_init_$Create$_0(mapCapacity(pairs.length))) : emptyMap();
  }
  function plus_2(_this__u8e3s4, map) {
    // Inline function 'kotlin.apply' call
    var this_0 = LinkedHashMap$LinkedHashMap_init_$Create$_1(_this__u8e3s4);
    this_0.m4(map);
    return this_0;
  }
  var EmptyMap$instance;
  function EmptyMap$getInstance() {
    if (EmptyMap$instance == null)
      new EmptyMap();
    return EmptyMap$instance;
  }
  function EmptyMap() {
    EmptyMap$instance = this;
    this.nb_1 = new Long(-888910638, 1920087921);
  }
  protoOf(EmptyMap).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, KtMap)) {
      tmp = other.s();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyMap).hashCode = function () {
    return 0;
  };
  protoOf(EmptyMap).toString = function () {
    return '{}';
  };
  protoOf(EmptyMap).l = function () {
    return 0;
  };
  protoOf(EmptyMap).s = function () {
    return true;
  };
  protoOf(EmptyMap).ob = function (key) {
    return false;
  };
  protoOf(EmptyMap).r1 = function (key) {
    if (!true)
      return false;
    return this.ob(key);
  };
  protoOf(EmptyMap).pb = function (key) {
    return null;
  };
  protoOf(EmptyMap).t1 = function (key) {
    if (!true)
      return null;
    return this.pb(key);
  };
  protoOf(EmptyMap).v = function () {
    return EmptySet$getInstance();
  };
  protoOf(EmptyMap).u1 = function () {
    return EmptySet$getInstance();
  };
  protoOf(EmptyMap).v1 = function () {
    return EmptyList$getInstance();
  };
  function toMap_0(_this__u8e3s4, destination) {
    // Inline function 'kotlin.apply' call
    putAll(destination, _this__u8e3s4);
    return destination;
  }
  function optimizeReadOnlyMap(_this__u8e3s4) {
    switch (_this__u8e3s4.l()) {
      case 0:
        var tmp = emptyMap();
        break;
      case 1:
        // Inline function 'kotlin.collections.toSingletonMapOrSelf' call

        tmp = _this__u8e3s4;
        break;
      default:
        tmp = _this__u8e3s4;
        break;
    }
    return tmp;
  }
  function toMutableMap(_this__u8e3s4) {
    return LinkedHashMap$LinkedHashMap_init_$Create$_1(_this__u8e3s4);
  }
  function toMap_1(_this__u8e3s4, destination) {
    // Inline function 'kotlin.apply' call
    putAll_0(destination, _this__u8e3s4);
    return destination;
  }
  function putAll(_this__u8e3s4, pairs) {
    var _iterator__ex2g4s = pairs.i();
    while (_iterator__ex2g4s.j()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.k();
      var key = _destruct__k2r9zo.qb();
      var value = _destruct__k2r9zo.rb();
      _this__u8e3s4.v3(key, value);
    }
  }
  function putAll_0(_this__u8e3s4, pairs) {
    var inductionVariable = 0;
    var last = pairs.length;
    while (inductionVariable < last) {
      var _destruct__k2r9zo = pairs[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var key = _destruct__k2r9zo.qb();
      var value = _destruct__k2r9zo.rb();
      _this__u8e3s4.v3(key, value);
    }
  }
  function hashMapOf(pairs) {
    // Inline function 'kotlin.apply' call
    var this_0 = HashMap$HashMap_init_$Create$_0(mapCapacity(pairs.length));
    putAll_0(this_0, pairs);
    return this_0;
  }
  function removeAll(_this__u8e3s4, predicate) {
    return filterInPlace(_this__u8e3s4, predicate, true);
  }
  function removeAll_0(_this__u8e3s4, predicate) {
    return filterInPlace_0(_this__u8e3s4, predicate, true);
  }
  function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
    if (!isInterface(_this__u8e3s4, RandomAccess)) {
      return filterInPlace_0(isInterface(_this__u8e3s4, MutableIterable) ? _this__u8e3s4 : THROW_CCE(), predicate, predicateResultToRemove);
    }
    var writeIndex = 0;
    var inductionVariable = 0;
    var last = get_lastIndex_0(_this__u8e3s4);
    if (inductionVariable <= last)
      $l$loop: do {
        var readIndex = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = _this__u8e3s4.m(readIndex);
        if (predicate(element) === predicateResultToRemove)
          continue $l$loop;
        if (!(writeIndex === readIndex)) {
          _this__u8e3s4.n2(writeIndex, element);
        }
        writeIndex = writeIndex + 1 | 0;
      }
       while (!(readIndex === last));
    if (writeIndex < _this__u8e3s4.l()) {
      var inductionVariable_0 = get_lastIndex_0(_this__u8e3s4);
      var last_0 = writeIndex;
      if (last_0 <= inductionVariable_0)
        do {
          var removeIndex = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          _this__u8e3s4.z2(removeIndex);
        }
         while (!(removeIndex === last_0));
      return true;
    } else {
      return false;
    }
  }
  function filterInPlace_0(_this__u8e3s4, predicate, predicateResultToRemove) {
    var result = false;
    // Inline function 'kotlin.with' call
    var $this$with = _this__u8e3s4.i();
    while ($this$with.j())
      if (predicate($this$with.k()) === predicateResultToRemove) {
        $this$with.x2();
        result = true;
      }
    return result;
  }
  function addAll(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection))
      return _this__u8e3s4.r(elements);
    else {
      var result = false;
      var _iterator__ex2g4s = elements.i();
      while (_iterator__ex2g4s.j()) {
        var item = _iterator__ex2g4s.k();
        if (_this__u8e3s4.h(item))
          result = true;
      }
      return result;
    }
  }
  function addAll_0(_this__u8e3s4, elements) {
    var result = false;
    var _iterator__ex2g4s = elements.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      if (_this__u8e3s4.h(item))
        result = true;
    }
    return result;
  }
  function convertToListIfNotCollection(_this__u8e3s4) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4;
    } else {
      tmp = toList(_this__u8e3s4);
    }
    return tmp;
  }
  function removeAll_1(_this__u8e3s4, elements) {
    return _this__u8e3s4.t2(convertToListIfNotCollection(elements));
  }
  function IntIterator() {
  }
  protoOf(IntIterator).k = function () {
    return this.sb();
  };
  function generateSequence(seedFunction, nextFunction) {
    return new GeneratorSequence(seedFunction, nextFunction);
  }
  function TransformingSequence$iterator$1(this$0) {
    this.ub_1 = this$0;
    this.tb_1 = this$0.vb_1.i();
  }
  protoOf(TransformingSequence$iterator$1).k = function () {
    return this.ub_1.wb_1(this.tb_1.k());
  };
  protoOf(TransformingSequence$iterator$1).j = function () {
    return this.tb_1.j();
  };
  function TransformingSequence(sequence, transformer) {
    this.vb_1 = sequence;
    this.wb_1 = transformer;
  }
  protoOf(TransformingSequence).i = function () {
    return new TransformingSequence$iterator$1(this);
  };
  function _no_name_provided_$calcNext_xsrigz($this) {
    while ($this.xb_1.j()) {
      var item = $this.xb_1.k();
      if ($this.ac_1.dc_1(item) === $this.ac_1.cc_1) {
        $this.zb_1 = item;
        $this.yb_1 = 1;
        return Unit$instance;
      }
    }
    $this.yb_1 = 0;
  }
  function FilteringSequence$iterator$1(this$0) {
    this.ac_1 = this$0;
    this.xb_1 = this$0.bc_1.i();
    this.yb_1 = -1;
    this.zb_1 = null;
  }
  protoOf(FilteringSequence$iterator$1).k = function () {
    if (this.yb_1 === -1) {
      _no_name_provided_$calcNext_xsrigz(this);
    }
    if (this.yb_1 === 0)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var result = this.zb_1;
    this.zb_1 = null;
    this.yb_1 = -1;
    return result;
  };
  protoOf(FilteringSequence$iterator$1).j = function () {
    if (this.yb_1 === -1) {
      _no_name_provided_$calcNext_xsrigz(this);
    }
    return this.yb_1 === 1;
  };
  function FilteringSequence(sequence, sendWhen, predicate) {
    sendWhen = sendWhen === VOID ? true : sendWhen;
    this.bc_1 = sequence;
    this.cc_1 = sendWhen;
    this.dc_1 = predicate;
  }
  protoOf(FilteringSequence).i = function () {
    return new FilteringSequence$iterator$1(this);
  };
  function _no_name_provided_$calcNext_xsrigz_0($this) {
    $this.ec_1 = $this.fc_1 === -2 ? $this.gc_1.hc_1() : $this.gc_1.ic_1(ensureNotNull($this.ec_1));
    $this.fc_1 = $this.ec_1 == null ? 0 : 1;
  }
  function GeneratorSequence$iterator$1(this$0) {
    this.gc_1 = this$0;
    this.ec_1 = null;
    this.fc_1 = -2;
  }
  protoOf(GeneratorSequence$iterator$1).k = function () {
    if (this.fc_1 < 0) {
      _no_name_provided_$calcNext_xsrigz_0(this);
    }
    if (this.fc_1 === 0)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var result = ensureNotNull(this.ec_1);
    this.fc_1 = -1;
    return result;
  };
  protoOf(GeneratorSequence$iterator$1).j = function () {
    if (this.fc_1 < 0) {
      _no_name_provided_$calcNext_xsrigz_0(this);
    }
    return this.fc_1 === 1;
  };
  function GeneratorSequence(getInitialValue, getNextValue) {
    this.hc_1 = getInitialValue;
    this.ic_1 = getNextValue;
  }
  protoOf(GeneratorSequence).i = function () {
    return new GeneratorSequence$iterator$1(this);
  };
  function setOf_0(elements) {
    return toSet(elements);
  }
  function setOfNotNull(elements) {
    return filterNotNullTo(elements, LinkedHashSet$LinkedHashSet_init_$Create$());
  }
  function emptySet() {
    return EmptySet$getInstance();
  }
  function optimizeReadOnlySet(_this__u8e3s4) {
    switch (_this__u8e3s4.l()) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4.i().k());
      default:
        return _this__u8e3s4;
    }
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet$HashSet_init_$Create$_0(mapCapacity(elements.length)));
  }
  var EmptySet$instance;
  function EmptySet$getInstance() {
    if (EmptySet$instance == null)
      new EmptySet();
    return EmptySet$instance;
  }
  function EmptySet() {
    EmptySet$instance = this;
    this.jc_1 = new Long(1993859828, 793161749);
  }
  protoOf(EmptySet).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, KtSet)) {
      tmp = other.s();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptySet).hashCode = function () {
    return 0;
  };
  protoOf(EmptySet).toString = function () {
    return '[]';
  };
  protoOf(EmptySet).l = function () {
    return 0;
  };
  protoOf(EmptySet).s = function () {
    return true;
  };
  protoOf(EmptySet).jb = function (element) {
    return false;
  };
  protoOf(EmptySet).t = function (element) {
    if (!false)
      return false;
    var tmp = ensureNotNull(element);
    var tmp_0;
    if (false) {
      tmp_0 = tmp;
    } else {
      tmp_0 = THROW_CCE();
    }
    return this.jb(tmp_0);
  };
  protoOf(EmptySet).kc = function (elements) {
    return elements.s();
  };
  protoOf(EmptySet).o1 = function (elements) {
    return this.kc(elements);
  };
  protoOf(EmptySet).i = function () {
    return EmptyIterator$instance;
  };
  function compareValues(a, b) {
    if (a == null)
      return b == null ? 0 : -1;
    if (b == null)
      return 1;
    var tmp = ensureNotNull(a);
    return compareTo(isComparable(tmp) ? tmp : THROW_CCE(), b);
  }
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  var IntRange$Companion$instance;
  function IntRange$Companion$getInstance() {
    IntRange$static_init();
    return IntRange$Companion$instance;
  }
  var IntRange$static_init_state;
  function IntRange$static_init() {
    var state = IntRange$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(IntRange);
    }
    IntRange$static_init_state = 0;
    try {
      if (IntRange$Companion$instance == null)
        new IntRange$Companion();
    } catch ($p) {
      var reason = $p;
      IntRange$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function IntRange$Companion() {
    IntRange$Companion$instance = this;
    this.y_1 = new IntRange(1, 0);
  }
  function IntRange(start, endInclusive) {
    IntRange$Companion$getInstance();
    IntRange$static_init();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).p9 = function () {
    return this.lc_1;
  };
  protoOf(IntRange).q9 = function () {
    return this.mc_1;
  };
  protoOf(IntRange).s = function () {
    return this.lc_1 > this.mc_1;
  };
  protoOf(IntRange).equals = function (other) {
    return protoOf(IntProgression).equals.call(this, other);
  };
  protoOf(IntRange).hashCode = function () {
    return protoOf(IntProgression).hashCode.call(this);
  };
  protoOf(IntRange).toString = function () {
    return '' + this.lc_1 + '..' + this.mc_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.oc_1 = step;
    this.pc_1 = last;
    this.qc_1 = this.oc_1 > 0 ? first <= last : first >= last;
    this.rc_1 = this.qc_1 ? first : this.pc_1;
  }
  protoOf(IntProgressionIterator).j = function () {
    return this.qc_1;
  };
  protoOf(IntProgressionIterator).sb = function () {
    var value = this.rc_1;
    if (value === this.pc_1) {
      if (!this.qc_1)
        throw NoSuchElementException$NoSuchElementException_init_$Create$();
      this.qc_1 = false;
    } else {
      this.rc_1 = this.rc_1 + this.oc_1 | 0;
    }
    return value;
  };
  var IntProgression$Companion$instance;
  function IntProgression$Companion() {
  }
  protoOf(IntProgression$Companion).z = function (rangeStart, rangeEnd, step) {
    return new IntProgression(rangeStart, rangeEnd, step);
  };
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.lc_1 = start;
    this.mc_1 = getProgressionLastElement(start, endInclusive, step);
    this.nc_1 = step;
  }
  protoOf(IntProgression).i = function () {
    return new IntProgressionIterator(this.lc_1, this.mc_1, this.nc_1);
  };
  protoOf(IntProgression).s = function () {
    return this.nc_1 > 0 ? this.lc_1 > this.mc_1 : this.lc_1 < this.mc_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.s() && other.s() || (this.lc_1 === other.lc_1 && this.mc_1 === other.mc_1 && this.nc_1 === other.nc_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.s() ? -1 : imul(31, imul(31, this.lc_1) + this.mc_1 | 0) + this.nc_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.nc_1 > 0 ? '' + this.lc_1 + '..' + this.mc_1 + ' step ' + this.nc_1 : '' + this.lc_1 + ' downTo ' + this.mc_1 + ' step ' + (-this.nc_1 | 0);
  };
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.g(transform(element));
    else {
      if (element == null || isCharSequence(element))
        _this__u8e3s4.g(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.w6(element.c1_1);
        else {
          _this__u8e3s4.g(toString_1(element));
        }
      }
    }
  }
  function titlecase(_this__u8e3s4) {
    return titlecaseImpl(_this__u8e3s4);
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$1 = toString(thisUpper).toLowerCase();
      var tmp_0 = charCodeAt(tmp$ret$1, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$5 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
    }
    return tmp;
  }
  function toIntOrNull(_this__u8e3s4) {
    return toIntOrNull_0(_this__u8e3s4, 10);
  }
  function toIntOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charCodeAt(_this__u8e3s4, 0);
    if (Char$compareTo_impl_dm7mnv(firstChar, Char$__init__impl__fq95zl(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === Char$__init__impl__fq95zl(45)) {
        isNegative = true;
        limit = -2147483648;
      } else if (firstChar === Char$__init__impl__fq95zl(43)) {
        isNegative = false;
        limit = -2147483647;
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = -2147483647;
    }
    var limitForMaxRadix = -59652323;
    var limitBeforeMul = limitForMaxRadix;
    var result = 0;
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (result < limitBeforeMul) {
          if (limitBeforeMul === limitForMaxRadix) {
            limitBeforeMul = limit / radix | 0;
            if (result < limitBeforeMul) {
              return null;
            }
          } else {
            return null;
          }
        }
        result = imul(result, radix);
        if (result < (limit + digit | 0))
          return null;
        result = result - digit | 0;
      }
       while (inductionVariable < length);
    return isNegative ? result : -result | 0;
  }
  function numberFormatError(input) {
    throw NumberFormatException$NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
  }
  function substringAfter(_this__u8e3s4, delimiter, missingDelimiterValue) {
    missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
    var index = indexOf_0(_this__u8e3s4, delimiter);
    return index === -1 ? missingDelimiterValue : substring_0(_this__u8e3s4, index + delimiter.length | 0, _this__u8e3s4.length);
  }
  function trim(_this__u8e3s4) {
    // Inline function 'kotlin.text.trim' call
    var startIndex = 0;
    var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
    var startFound = false;
    $l$loop: while (startIndex <= endIndex) {
      var index = !startFound ? startIndex : endIndex;
      var p0 = charSequenceGet(_this__u8e3s4, index);
      var match = isWhitespace(p0);
      if (!startFound) {
        if (!match)
          startFound = true;
        else
          startIndex = startIndex + 1 | 0;
      } else {
        if (!match)
          break $l$loop;
        else
          endIndex = endIndex - 1 | 0;
      }
    }
    return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
  }
  function substringAfterLast(_this__u8e3s4, delimiter, missingDelimiterValue) {
    missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
    var index = lastIndexOf(_this__u8e3s4, delimiter);
    return index === -1 ? missingDelimiterValue : substring_0(_this__u8e3s4, index + delimiter.length | 0, _this__u8e3s4.length);
  }
  function substringBeforeLast(_this__u8e3s4, delimiter, missingDelimiterValue) {
    missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
    var index = lastIndexOf(_this__u8e3s4, delimiter);
    return index === -1 ? missingDelimiterValue : substring_0(_this__u8e3s4, 0, index);
  }
  function startsWith_0(_this__u8e3s4, char, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return charSequenceLength(_this__u8e3s4) > 0 && equals_0(charSequenceGet(_this__u8e3s4, 0), char, ignoreCase);
  }
  function lines(_this__u8e3s4) {
    return toList_1(lineSequence(_this__u8e3s4));
  }
  function isBlank(_this__u8e3s4) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.all' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(_this__u8e3s4)) {
        var element = charSequenceGet(_this__u8e3s4, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (!isWhitespace(element)) {
          tmp$ret$0 = false;
          break $l$block;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  function contains(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (typeof other === 'string') {
      tmp = indexOf_0(_this__u8e3s4, other, VOID, ignoreCase) >= 0;
    } else {
      tmp = indexOf_1(_this__u8e3s4, other, 0, charSequenceLength(_this__u8e3s4), ignoreCase) >= 0;
    }
    return tmp;
  }
  function trimEnd(_this__u8e3s4) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.trimEnd' call
      var inductionVariable = charSequenceLength(_this__u8e3s4) - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var p0 = charSequenceGet(_this__u8e3s4, index);
          if (!isWhitespace(p0)) {
            tmp$ret$0 = charSequenceSubSequence(_this__u8e3s4, 0, index + 1 | 0);
            break $l$block;
          }
        }
         while (0 <= inductionVariable);
      tmp$ret$0 = '';
    }
    return tmp$ret$0;
  }
  function substringBefore(_this__u8e3s4, delimiter, missingDelimiterValue) {
    missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
    var index = indexOf_0(_this__u8e3s4, delimiter);
    return index === -1 ? missingDelimiterValue : substring_0(_this__u8e3s4, 0, index);
  }
  function substringBefore_0(_this__u8e3s4, delimiter, missingDelimiterValue) {
    missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
    var index = indexOf_2(_this__u8e3s4, delimiter);
    return index === -1 ? missingDelimiterValue : substring_0(_this__u8e3s4, 0, index);
  }
  function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    if (delimiters.length === 1) {
      return split_0(_this__u8e3s4, toString(delimiters[0]), ignoreCase, limit);
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var tmp$ret$2 = substring_1(_this__u8e3s4, item);
      destination.h(tmp$ret$2);
    }
    return destination;
  }
  function removeSurrounding(_this__u8e3s4, delimiter) {
    return removeSurrounding_0(_this__u8e3s4, delimiter, delimiter);
  }
  function contains_0(_this__u8e3s4, char, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return indexOf_2(_this__u8e3s4, char, VOID, ignoreCase) >= 0;
  }
  function substringBeforeLast_0(_this__u8e3s4, delimiter, missingDelimiterValue) {
    missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
    var index = lastIndexOf_0(_this__u8e3s4, delimiter);
    return index === -1 ? missingDelimiterValue : substring_0(_this__u8e3s4, 0, index);
  }
  function substringAfter_0(_this__u8e3s4, delimiter, missingDelimiterValue) {
    missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
    var index = indexOf_2(_this__u8e3s4, delimiter);
    return index === -1 ? missingDelimiterValue : substring_0(_this__u8e3s4, index + 1 | 0, _this__u8e3s4.length);
  }
  function indexOf_0(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_1(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(string, startIndex);
    }
    return tmp;
  }
  function get_lastIndex_1(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function lastIndexOf(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? get_lastIndex_1(_this__u8e3s4) : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_1(_this__u8e3s4, string, startIndex, 0, ignoreCase, true);
    } else {
      // Inline function 'kotlin.text.nativeLastIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.lastIndexOf(string, startIndex);
    }
    return tmp;
  }
  function lineSequence(_this__u8e3s4) {
    // Inline function 'kotlin.sequences.Sequence' call
    return new lineSequence$$inlined$Sequence$1(_this__u8e3s4);
  }
  function indexOf_1(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
    last = last === VOID ? false : last;
    var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_1(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
    var tmp;
    if (typeof _this__u8e3s4 === 'string') {
      tmp = typeof other === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable = indices.lc_1;
      var last_0 = indices.mc_1;
      var step = indices.nc_1;
      if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
            return index;
        }
         while (!(index === last_0));
    } else {
      var inductionVariable_0 = indices.lc_1;
      var last_1 = indices.mc_1;
      var step_0 = indices.nc_1;
      if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step_0 | 0;
          if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
            return index_0;
        }
         while (!(index_0 === last_1));
    }
    return -1;
  }
  function indexOf_2(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(str, startIndex);
    }
    return tmp;
  }
  function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
    requireNonNegativeLimit(limit);
    var currentOffset = 0;
    var nextIndex = indexOf_0(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    if (nextIndex === -1 || limit === 1) {
      return listOf(toString_1(_this__u8e3s4));
    }
    var isLimited = limit > 0;
    var result = ArrayList$ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
    $l$loop: do {
      var tmp2 = currentOffset;
      // Inline function 'kotlin.text.substring' call
      var endIndex = nextIndex;
      var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
      result.h(tmp$ret$0);
      currentOffset = nextIndex + delimiter.length | 0;
      if (isLimited && result.l() === (limit - 1 | 0))
        break $l$loop;
      nextIndex = indexOf_0(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    }
     while (!(nextIndex === -1));
    var tmp2_0 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = charSequenceLength(_this__u8e3s4);
    var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
    result.h(tmp$ret$1);
    return result;
  }
  function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    requireNonNegativeLimit(limit);
    return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimiters, ignoreCase));
  }
  function substring_1(_this__u8e3s4, range) {
    return toString_1(charSequenceSubSequence(_this__u8e3s4, range.p9(), range.q9() + 1 | 0));
  }
  function removeSurrounding_0(_this__u8e3s4, prefix, suffix) {
    if (_this__u8e3s4.length >= (charSequenceLength(prefix) + charSequenceLength(suffix) | 0) && startsWith_1(_this__u8e3s4, prefix) && endsWith_0(_this__u8e3s4, suffix)) {
      return substring_0(_this__u8e3s4, charSequenceLength(prefix), _this__u8e3s4.length - charSequenceLength(suffix) | 0);
    }
    return _this__u8e3s4;
  }
  function lastIndexOf_0(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? get_lastIndex_1(_this__u8e3s4) : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = lastIndexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeLastIndexOf' call
      // Inline function 'kotlin.text.nativeLastIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.lastIndexOf(str, startIndex);
    }
    return tmp;
  }
  var LinesIterator$State$instance;
  function LinesIterator$State() {
    this.sc_1 = 0;
    this.tc_1 = 1;
    this.uc_1 = 2;
  }
  function LinesIterator(string) {
    this.vc_1 = string;
    this.wc_1 = 0;
    this.xc_1 = 0;
    this.yc_1 = 0;
    this.zc_1 = 0;
  }
  protoOf(LinesIterator).j = function () {
    if (!(this.wc_1 === 0)) {
      return this.wc_1 === 1;
    }
    if (this.zc_1 < 0) {
      this.wc_1 = 2;
      return false;
    }
    var _delimiterLength = -1;
    var _delimiterStartIndex = charSequenceLength(this.vc_1);
    var inductionVariable = this.xc_1;
    var last = charSequenceLength(this.vc_1);
    if (inductionVariable < last)
      $l$loop: do {
        var idx = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = charSequenceGet(this.vc_1, idx);
        if (c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13)) {
          _delimiterLength = c === Char$__init__impl__fq95zl(13) && (idx + 1 | 0) < charSequenceLength(this.vc_1) && charSequenceGet(this.vc_1, idx + 1 | 0) === Char$__init__impl__fq95zl(10) ? 2 : 1;
          _delimiterStartIndex = idx;
          break $l$loop;
        }
      }
       while (inductionVariable < last);
    this.wc_1 = 1;
    this.zc_1 = _delimiterLength;
    this.yc_1 = _delimiterStartIndex;
    return true;
  };
  protoOf(LinesIterator).k = function () {
    if (!this.j()) {
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    }
    this.wc_1 = 0;
    var lastIndex = this.yc_1;
    var firstIndex = this.xc_1;
    this.xc_1 = this.yc_1 + this.zc_1 | 0;
    // Inline function 'kotlin.text.substring' call
    var this_0 = this.vc_1;
    return toString_1(charSequenceSubSequence(this_0, firstIndex, lastIndex));
  };
  function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
      return false;
    }
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
          return false;
      }
       while (inductionVariable < length);
    return true;
  }
  function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.indexOf(str, startIndex);
    }
    var inductionVariable = coerceAtLeast(startIndex, 0);
    var last = get_lastIndex_1(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last_0 = chars.length;
          while (inductionVariable_0 < last_0) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$3 = true;
              break $l$block;
            }
          }
          tmp$ret$3 = false;
        }
        if (tmp$ret$3)
          return index;
      }
       while (!(index === last));
    return -1;
  }
  function requireNonNegativeLimit(limit) {
    // Inline function 'kotlin.require' call
    if (!(limit >= 0)) {
      var message = 'Limit must be non-negative, but was ' + limit;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit$instance;
  }
  function _no_name_provided_$calcNext_xsrigz_1($this) {
    if ($this.cd_1 < 0) {
      $this.ad_1 = 0;
      $this.dd_1 = null;
    } else {
      var tmp;
      var tmp_0;
      if ($this.fd_1.id_1 > 0) {
        $this.ed_1 = $this.ed_1 + 1 | 0;
        tmp_0 = $this.ed_1 >= $this.fd_1.id_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = true;
      } else {
        tmp = $this.cd_1 > charSequenceLength($this.fd_1.gd_1);
      }
      if (tmp) {
        $this.dd_1 = numberRangeToNumber($this.bd_1, get_lastIndex_1($this.fd_1.gd_1));
        $this.cd_1 = -1;
      } else {
        var match = $this.fd_1.jd_1($this.fd_1.gd_1, $this.cd_1);
        if (match == null) {
          $this.dd_1 = numberRangeToNumber($this.bd_1, get_lastIndex_1($this.fd_1.gd_1));
          $this.cd_1 = -1;
        } else {
          var index = match.qb();
          var length = match.rb();
          $this.dd_1 = until($this.bd_1, index);
          $this.bd_1 = index + length | 0;
          $this.cd_1 = $this.bd_1 + (length === 0 ? 1 : 0) | 0;
        }
      }
      $this.ad_1 = 1;
    }
  }
  function DelimitedRangesSequence$iterator$1(this$0) {
    this.fd_1 = this$0;
    this.ad_1 = -1;
    this.bd_1 = coerceIn(this$0.hd_1, 0, charSequenceLength(this$0.gd_1));
    this.cd_1 = this.bd_1;
    this.dd_1 = null;
    this.ed_1 = 0;
  }
  protoOf(DelimitedRangesSequence$iterator$1).k = function () {
    if (this.ad_1 === -1) {
      _no_name_provided_$calcNext_xsrigz_1(this);
    }
    if (this.ad_1 === 0)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var tmp = ensureNotNull(this.dd_1);
    var result = tmp instanceof IntRange ? tmp : THROW_CCE();
    this.dd_1 = null;
    this.ad_1 = -1;
    return result;
  };
  protoOf(DelimitedRangesSequence$iterator$1).j = function () {
    if (this.ad_1 === -1) {
      _no_name_provided_$calcNext_xsrigz_1(this);
    }
    return this.ad_1 === 1;
  };
  function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
    this.gd_1 = input;
    this.hd_1 = startIndex;
    this.id_1 = limit;
    this.jd_1 = getNextMatch;
  }
  protoOf(DelimitedRangesSequence).i = function () {
    return new DelimitedRangesSequence$iterator$1(this);
  };
  function startsWith_1(_this__u8e3s4, prefix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (!ignoreCase) {
      tmp_0 = typeof _this__u8e3s4 === 'string';
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = typeof prefix === 'string';
    } else {
      tmp = false;
    }
    if (tmp)
      return startsWith(_this__u8e3s4, prefix);
    else {
      return regionMatchesImpl(_this__u8e3s4, 0, prefix, 0, charSequenceLength(prefix), ignoreCase);
    }
  }
  function endsWith_0(_this__u8e3s4, suffix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (!ignoreCase) {
      tmp_0 = typeof _this__u8e3s4 === 'string';
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = typeof suffix === 'string';
    } else {
      tmp = false;
    }
    if (tmp)
      return endsWith(_this__u8e3s4, suffix);
    else {
      return regionMatchesImpl(_this__u8e3s4, charSequenceLength(_this__u8e3s4) - charSequenceLength(suffix) | 0, suffix, 0, charSequenceLength(suffix), ignoreCase);
    }
  }
  function lastIndexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? get_lastIndex_1(_this__u8e3s4) : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeLastIndexOf' call
      // Inline function 'kotlin.text.nativeLastIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.lastIndexOf(str, startIndex);
    }
    var inductionVariable = coerceAtMost(startIndex, get_lastIndex_1(_this__u8e3s4));
    if (0 <= inductionVariable)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last = chars.length;
          while (inductionVariable_0 < last) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$3 = true;
              break $l$block;
            }
          }
          tmp$ret$3 = false;
        }
        if (tmp$ret$3)
          return index;
      }
       while (0 <= inductionVariable);
    return -1;
  }
  function lineSequence$$inlined$Sequence$1($this_lineSequence) {
    this.kd_1 = $this_lineSequence;
  }
  protoOf(lineSequence$$inlined$Sequence$1).i = function () {
    return new LinesIterator(this.kd_1);
  };
  function rangesDelimitedBy$lambda($delimiters, $ignoreCase) {
    return function ($this$DelimitedRangesSequence, currentIndex) {
      // Inline function 'kotlin.let' call
      var it = indexOfAny($this$DelimitedRangesSequence, $delimiters, currentIndex, $ignoreCase);
      return it < 0 ? null : to(it, 1);
    };
  }
  function MatchNamedGroupCollection() {
  }
  function Pair(first, second) {
    this.lb_1 = first;
    this.mb_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.lb_1) + ', ' + toString_0(this.mb_1) + ')';
  };
  protoOf(Pair).qb = function () {
    return this.lb_1;
  };
  protoOf(Pair).rb = function () {
    return this.mb_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.lb_1 == null ? 0 : hashCode_0(this.lb_1);
    result = imul(result, 31) + (this.mb_1 == null ? 0 : hashCode_0(this.mb_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    if (!equals(this.lb_1, other.lb_1))
      return false;
    if (!equals(this.mb_1, other.mb_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function Triple(first, second, third) {
    this.ld_1 = first;
    this.md_1 = second;
    this.nd_1 = third;
  }
  protoOf(Triple).toString = function () {
    return '(' + toString_0(this.ld_1) + ', ' + toString_0(this.md_1) + ', ' + toString_0(this.nd_1) + ')';
  };
  protoOf(Triple).qb = function () {
    return this.ld_1;
  };
  protoOf(Triple).rb = function () {
    return this.md_1;
  };
  protoOf(Triple).od = function () {
    return this.nd_1;
  };
  protoOf(Triple).hashCode = function () {
    var result = this.ld_1 == null ? 0 : hashCode_0(this.ld_1);
    result = imul(result, 31) + (this.md_1 == null ? 0 : hashCode_0(this.md_1)) | 0;
    result = imul(result, 31) + (this.nd_1 == null ? 0 : hashCode_0(this.nd_1)) | 0;
    return result;
  };
  protoOf(Triple).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Triple))
      return false;
    if (!equals(this.ld_1, other.ld_1))
      return false;
    if (!equals(this.md_1, other.md_1))
      return false;
    if (!equals(this.nd_1, other.nd_1))
      return false;
    return true;
  };
  var UShort$Companion$instance;
  function UShort$Companion$getInstance() {
    UShort$static_init();
    return UShort$Companion$instance;
  }
  var UShort$static_init_state;
  function UShort$static_init() {
    var state = UShort$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(UShort);
    }
    UShort$static_init_state = 0;
    try {
      if (UShort$Companion$instance == null)
        new UShort$Companion();
    } catch ($p) {
      var reason = $p;
      UShort$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function UShort$__init__impl__7pn4oy(data) {
    UShort$static_init();
    return data;
  }
  function UShort$__get_data__impl__lsr6bz($this) {
    return $this;
  }
  function UShort$Companion() {
    UShort$Companion$instance = this;
    this.pd_1 = UShort$__init__impl__7pn4oy(0);
    this.qd_1 = UShort$__init__impl__7pn4oy(-1);
    this.rd_1 = 2;
    this.sd_1 = 16;
  }
  function UShort$compareTo_impl_ltfbkm($this, other) {
    // Inline function 'kotlin.UShort.toInt' call
    var tmp = UShort$__get_data__impl__lsr6bz($this) & 65535;
    // Inline function 'kotlin.UShort.toInt' call
    var tmp$ret$1 = UShort$__get_data__impl__lsr6bz(other) & 65535;
    return compareTo(tmp, tmp$ret$1);
  }
  function UShort$compareTo_impl_ltfbkm_0($this, other) {
    var tmp = ensureNotNull(other);
    return UShort$compareTo_impl_ltfbkm($this.td_1, tmp instanceof UShort ? tmp.td_1 : THROW_CCE());
  }
  function UShort$toString_impl_f4m4f0($this) {
    // Inline function 'kotlin.UShort.toInt' call
    return (UShort$__get_data__impl__lsr6bz($this) & 65535).toString();
  }
  function UShort$hashCode_impl_y5c0r9($this) {
    return $this;
  }
  function UShort$equals_impl_w3myrz($this, other) {
    if (!(other instanceof UShort))
      return false;
    if (!($this === other.td_1))
      return false;
    return true;
  }
  function UShort(data) {
    UShort$Companion$getInstance();
    this.td_1 = data;
  }
  protoOf(UShort).ud = function (other) {
    return UShort$compareTo_impl_ltfbkm(this.td_1, other);
  };
  protoOf(UShort).d = function (other) {
    return UShort$compareTo_impl_ltfbkm_0(this, other);
  };
  protoOf(UShort).toString = function () {
    return UShort$toString_impl_f4m4f0(this.td_1);
  };
  protoOf(UShort).hashCode = function () {
    return UShort$hashCode_impl_y5c0r9(this.td_1);
  };
  protoOf(UShort).equals = function (other) {
    return UShort$equals_impl_w3myrz(this.td_1, other);
  };
  var Arg$Literal$Companion$instance;
  function Arg$Literal$Companion() {
  }
  protoOf(Arg$Literal$Companion).vd = function (value) {
    var tmp;
    var tmp_0 = firstOrNull_1(value);
    if (equals(tmp_0 == null ? null : new Char(tmp_0), new Char(Char$__init__impl__fq95zl(34)))) {
      tmp = value;
    } else {
      tmp = '"' + value + '"';
    }
    var str = tmp;
    return new Arg$Literal(str);
  };
  var Arg$UnitNum$Normal$static_init_state;
  function Arg$UnitNum$Normal$static_init() {
    var state = Arg$UnitNum$Normal$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Arg$UnitNum$Normal);
    }
    Arg$UnitNum$Normal$static_init_state = 0;
    try {
      Arg$UnitNum$static_init();
    } catch ($p) {
      var reason = $p;
      Arg$UnitNum$Normal$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var Arg$UnitNum$Calc$static_init_state;
  function Arg$UnitNum$Calc$static_init() {
    var state = Arg$UnitNum$Calc$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Arg$UnitNum$Calc);
    }
    Arg$UnitNum$Calc$static_init_state = 0;
    try {
      Arg$UnitNum$static_init();
    } catch ($p) {
      var reason = $p;
      Arg$UnitNum$Calc$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var Arg$UnitNum$Function$static_init_state;
  function Arg$UnitNum$Function$static_init() {
    var state = Arg$UnitNum$Function$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Arg$UnitNum$Function);
    }
    Arg$UnitNum$Function$static_init_state = 0;
    try {
      Arg$UnitNum$static_init();
    } catch ($p) {
      var reason = $p;
      Arg$UnitNum$Function$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var Arg$UnitNum$Auto$static_init_state;
  function Arg$UnitNum$Auto$static_init() {
    var state = Arg$UnitNum$Auto$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Arg$UnitNum$Auto);
    }
    Arg$UnitNum$Auto$static_init_state = 0;
    try {
      Arg$UnitNum$static_init();
    } catch ($p) {
      var reason = $p;
      Arg$UnitNum$Auto$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var Arg$UnitNum$Auto$instance;
  function Arg$UnitNum$Auto$getInstance() {
    Arg$UnitNum$Auto$static_init();
    if (Arg$UnitNum$Auto$instance == null)
      new Arg$UnitNum$Auto();
    return Arg$UnitNum$Auto$instance;
  }
  var Arg$UnitNum$Companion$instance;
  function Arg$UnitNum$Companion$getInstance() {
    Arg$UnitNum$static_init();
    return Arg$UnitNum$Companion$instance;
  }
  function Arg$UnitNum$Companion$prependCalcToParens($this, $receiver) {
    // Inline function 'kotlin.text.fold' call
    var accumulator = '';
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength($receiver)) {
      var element = charSequenceGet($receiver, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var result = accumulator;
      var tmp;
      var tmp_0;
      if (element === Char$__init__impl__fq95zl(40)) {
        var tmp0_safe_receiver = lastOrNull_0(result);
        var tmp_1;
        var tmp_2 = tmp0_safe_receiver;
        if ((tmp_2 == null ? null : new Char(tmp_2)) == null) {
          tmp_1 = null;
        } else {
          tmp_1 = isLetter(tmp0_safe_receiver);
        }
        tmp_0 = !(tmp_1 === true);
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = 'calc' + new Char(element);
      } else {
        tmp = new Char(element);
      }
      accumulator = result + toString_1(tmp);
    }
    return accumulator;
  }
  function Arg$UnitNum$Companion$parseCalcNum($this, str, zeroUnit) {
    if (str === '0')
      return new Arg$UnitNum$Normal(0, zeroUnit);
    var tmp0 = $this.wd_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        if (startsWith(str, element + '(')) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var matchingMathFunction = tmp$ret$0;
    if (!(matchingMathFunction == null)) {
      // Inline function 'kotlin.collections.map' call
      var this_0 = splitNotInParens(parenContents(str), Char$__init__impl__fq95zl(44));
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s_0 = this_0.i();
      while (_iterator__ex2g4s_0.j()) {
        var item = _iterator__ex2g4s_0.k();
        var tmp$ret$4 = ensureNotNull(Arg$UnitNum$Companion$parseCalcNum(Arg$UnitNum$Companion$getInstance(), item, zeroUnit));
        destination.h(tmp$ret$4);
      }
      var args = destination;
      return new Arg$UnitNum$Function(matchingMathFunction, args);
    }
    if (startsWith(str, 'calc(')) {
      var expr = replace(replace(parenContents(str), '/', ' / '), '*', ' * ');
      var parts = splitNotInParens(expr, Char$__init__impl__fq95zl(32));
      switch (parts.l()) {
        case 0:
        case 2:
          var tmp = null;
          break;
        case 1:
          tmp = Arg$UnitNum$Companion$parseCalcNum($this, single_0(parts), zeroUnit);
          break;
        case 3:
          // Inline function 'kotlin.collections.component1' call

          var arg1 = parts.m(0);
          // Inline function 'kotlin.collections.component2' call

          var operation = parts.m(1);
          // Inline function 'kotlin.collections.component3' call

          var arg2 = parts.m(2);
          tmp = new Arg$UnitNum$Calc(ensureNotNull(Arg$UnitNum$Companion$parseCalcNum($this, arg1, zeroUnit)), ensureNotNull(Arg$UnitNum$Companion$parseCalcNum($this, arg2, zeroUnit)), single_1(operation));
          break;
        default:
          var newCalc = joinToString_0(take(parts, 3), ' ', 'calc(', ') ') + joinToString_0(drop(parts, 3), ' ');
          tmp = Arg$UnitNum$Companion$parseCalcNum($this, 'calc(' + newCalc + ')', zeroUnit);
          break;
      }
      return tmp;
    }
    var tmp$ret$8;
    $l$block_0: {
      // Inline function 'kotlin.text.dropWhile' call
      var inductionVariable = 0;
      var last = charSequenceLength(str) - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = charCodeAt(str, index);
          if (!(isDigit(it) || it === Char$__init__impl__fq95zl(46) || it === Char$__init__impl__fq95zl(45) || it === Char$__init__impl__fq95zl(43))) {
            tmp$ret$8 = substring(str, index);
            break $l$block_0;
          }
        }
         while (inductionVariable <= last);
      tmp$ret$8 = '';
    }
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var potentialUnit = tmp$ret$8.toLowerCase();
    var unit = get_units().t1(potentialUnit);
    if (!(unit == null)) {
      var num = dropLast_0(str, potentialUnit.length);
      var tmp1_elvis_lhs = toIntOrNull(num);
      return new Arg$UnitNum$Normal(tmp1_elvis_lhs == null ? toDouble(num) : tmp1_elvis_lhs, unit);
    }
    var tmp2_elvis_lhs = toIntOrNull(str);
    var tmp3_safe_receiver = tmp2_elvis_lhs == null ? toDoubleOrNull(str) : tmp2_elvis_lhs;
    var tmp_0;
    if (tmp3_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = new Arg$RawNumber(tmp3_safe_receiver);
    }
    return tmp_0;
  }
  var Arg$UnitNum$static_init_state;
  function Arg$UnitNum$static_init() {
    var state = Arg$UnitNum$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Arg$UnitNum);
    }
    Arg$UnitNum$static_init_state = 0;
    try {
      if (Arg$UnitNum$Companion$instance == null)
        new Arg$UnitNum$Companion();
    } catch ($p) {
      var reason = $p;
      Arg$UnitNum$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Arg$UnitNum$Normal(value, type) {
    Arg$UnitNum$Normal$static_init();
    Arg$UnitNum.call(this, (numberToDouble(value) < 0.0 ? '(' + toString_1(value) + ')' : toString_1(value)) + '.' + type);
    this.yd_1 = value;
    this.zd_1 = type;
  }
  function Arg$UnitNum$Calc(arg1, arg2, operation) {
    Arg$UnitNum$Calc$static_init();
    // Inline function 'kotlin.run' call
    Arg$UnitNum$Companion$getInstance();
    // Inline function 'kotlin.let' call
    var tmp;
    if (arg1 instanceof Arg$UnitNum$Calc) {
      tmp = '(' + arg1.toString() + ')';
    } else {
      tmp = arg1.toString();
    }
    var arg1Str = tmp;
    // Inline function 'kotlin.let' call
    var tmp_0;
    if (arg2 instanceof Arg$UnitNum$Calc) {
      tmp_0 = '(' + arg2.toString() + ')';
    } else {
      tmp_0 = arg2.toString();
    }
    var arg2Str = tmp_0;
    var tmp$ret$0 = arg1Str + ' ' + toString(operation) + ' ' + arg2Str;
    Arg$UnitNum.call(this, tmp$ret$0);
    this.be_1 = arg1;
    this.ce_1 = arg2;
    this.de_1 = operation;
  }
  function Arg$UnitNum$Function(name, args) {
    Arg$UnitNum$Function$static_init();
    Arg$UnitNum.call(this, name + '(' + joinToString_0(args) + ')');
    this.fe_1 = name;
    this.ge_1 = args;
  }
  function Arg$UnitNum$Auto() {
    Arg$UnitNum$Auto$instance = this;
    Arg$UnitNum$Auto$static_init();
    Arg$UnitNum.call(this, 'autoLength');
  }
  function Arg$UnitNum$Companion() {
    Arg$UnitNum$Companion$instance = this;
    this.wd_1 = listOf_0(['min', 'max', 'clamp']);
  }
  protoOf(Arg$UnitNum$Companion).he = function (str, zeroUnit) {
    var tmp = Arg$UnitNum$Companion$parseCalcNum(this, Arg$UnitNum$Companion$prependCalcToParens(this, str), zeroUnit);
    return tmp instanceof Arg$UnitNum ? tmp : null;
  };
  protoOf(Arg$UnitNum$Companion).ie = function (str, zeroUnit, $super) {
    zeroUnit = zeroUnit === VOID ? 'px' : zeroUnit;
    return $super === VOID ? this.he(str, zeroUnit) : $super.he.call(this, str, zeroUnit);
  };
  protoOf(Arg$UnitNum$Companion).je = function (str, zeroUnit) {
    var unitNum = str === 'auto' ? Arg$UnitNum$Auto$getInstance() : this.he(str, zeroUnit);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.requireNotNull' call
      if (unitNum == null) {
        var message = 'Not a unit number: ' + str;
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
      } else {
        tmp$ret$0 = unitNum;
        break $l$block;
      }
    }
    return tmp$ret$0;
  };
  protoOf(Arg$UnitNum$Companion).ke = function (str, zeroUnit, $super) {
    zeroUnit = zeroUnit === VOID ? 'px' : zeroUnit;
    return $super === VOID ? this.je(str, zeroUnit) : $super.je.call(this, str, zeroUnit);
  };
  var Arg$Property$Companion$instance;
  function Arg$Property$Companion() {
  }
  protoOf(Arg$Property$Companion).le = function (className, value) {
    return new Arg$Property(className, kebabToPascalCase(value));
  };
  var Arg$Function$Companion$instance;
  function Arg$Function$Function_init_$Init$(name, arg, $this) {
    Arg$Function.call($this, name, listOf(arg));
    return $this;
  }
  function Arg$Function$Function_init_$Create$(name, arg) {
    return Arg$Function$Function_init_$Init$(name, arg, objectCreate(protoOf(Arg$Function)));
  }
  function Arg$Function$Companion() {
  }
  var Arg$Companion$instance;
  function Arg$Literal(value) {
    Arg.call(this, value);
  }
  function Arg$FancyNumber(value) {
    Arg.call(this, value);
  }
  function Arg$Hex(value) {
    Arg$FancyNumber.call(this, '0x' + value);
  }
  function Arg$Float(value) {
    Arg$FancyNumber.call(this, toString_1(value) + 'f');
  }
  function Arg$CalcNumber(value) {
    Arg.call(this, value);
  }
  function Arg$RawNumber(value) {
    Arg$CalcNumber.call(this, toString_1(value));
  }
  function Arg$UnitNum(value) {
    Arg$UnitNum$Companion$getInstance();
    Arg$UnitNum$static_init();
    Arg$CalcNumber.call(this, value);
  }
  function Arg$Property(className, value) {
    var tmp;
    if (className == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = className + '.';
    }
    // Inline function 'kotlin.text.orEmpty' call
    var tmp0_elvis_lhs = tmp;
    var tmp$ret$2 = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
    Arg.call(this, tmp$ret$2 + value);
    this.ne_1 = className;
    this.oe_1 = value;
  }
  function Arg$NamedArg(name, value) {
    Arg.call(this, name + ' = ' + value.toString());
    this.qe_1 = name;
    this.re_1 = value;
  }
  function Arg$Function(name, args, lambdaStatements) {
    args = args === VOID ? emptyList() : args;
    lambdaStatements = lambdaStatements === VOID ? emptyList() : lambdaStatements;
    var tmp;
    if (lambdaStatements.s()) {
      tmp = name + '(' + joinToString_0(args, ', ') + ')';
    } else {
      var argsStr = args.s() ? '' : joinToString_0(args, ', ', '(', ')');
      var lambdaStr = joinToString_0(lambdaStatements, '\n\t\t', ' {\n\t\t', '\n\t}');
      tmp = name + argsStr + lambdaStr;
    }
    Arg.call(this, tmp);
    this.te_1 = name;
    this.ue_1 = args;
    this.ve_1 = lambdaStatements;
  }
  protoOf(Arg$Function).we = function (indentLevel) {
    return asCodeBlocks(this instanceof Arg ? this : THROW_CCE(), indentLevel);
  };
  function Arg$ExtensionCall(property, function_0) {
    Arg.call(this, property.toString() + '.' + toString_1(function_0));
    this.ze_1 = property;
    this.af_1 = function_0;
  }
  function Arg$Companion() {
  }
  function Arg(value) {
    this.bf_1 = value;
  }
  protoOf(Arg).toString = function () {
    return this.bf_1;
  };
  protoOf(Arg).hashCode = function () {
    return getStringHashCode(this.bf_1);
  };
  protoOf(Arg).equals = function (other) {
    var tmp;
    if (other instanceof Arg) {
      tmp = other.bf_1 === this.bf_1;
    } else {
      tmp = false;
    }
    return tmp;
  };
  function asCodeBlocks(_this__u8e3s4, indentLevel, functionType, nestedCalc) {
    functionType = functionType === VOID ? CodeElement$Plain$getInstance() : functionType;
    nestedCalc = nestedCalc === VOID ? false : nestedCalc;
    var tmp;
    if (_this__u8e3s4 instanceof Arg$Literal) {
      tmp = listOf(new CodeBlock(_this__u8e3s4.toString(), CodeElement$String$getInstance()));
    } else {
      var tmp_0;
      if (_this__u8e3s4 instanceof Arg$FancyNumber) {
        tmp_0 = true;
      } else {
        tmp_0 = _this__u8e3s4 instanceof Arg$RawNumber;
      }
      if (tmp_0) {
        tmp = listOf(new CodeBlock(_this__u8e3s4.toString(), CodeElement$Number$getInstance()));
      } else {
        if (_this__u8e3s4 instanceof Arg$Property) {
          var tmp1_safe_receiver = _this__u8e3s4.ne_1;
          var tmp_1;
          if (tmp1_safe_receiver == null) {
            tmp_1 = null;
          } else {
            // Inline function 'kotlin.let' call
            tmp_1 = new CodeBlock(tmp1_safe_receiver + '.', CodeElement$Plain$getInstance());
          }
          tmp = listOfNotNull([tmp_1, new CodeBlock(_this__u8e3s4.oe_1, CodeElement$Property$getInstance())]);
        } else {
          if (_this__u8e3s4 instanceof Arg$UnitNum$Normal) {
            // Inline function 'kotlin.collections.buildList' call
            // Inline function 'kotlin.collections.buildListInternal' call
            // Inline function 'kotlin.apply' call
            var this_0 = ArrayList$ArrayList_init_$Create$();
            this_0.h(new CodeBlock(toString_1(_this__u8e3s4.yd_1), CodeElement$Number$getInstance()));
            if (numberToDouble(_this__u8e3s4.yd_1) < 0.0) {
              this_0.l3(0, new CodeBlock('(', CodeElement$Plain$getInstance()));
              this_0.h(new CodeBlock(')', CodeElement$Plain$getInstance()));
            }
            this_0.h(new CodeBlock('.', CodeElement$Plain$getInstance()));
            this_0.h(new CodeBlock(_this__u8e3s4.zd_1, CodeElement$Property$getInstance()));
            tmp = this_0.d4();
          } else {
            if (_this__u8e3s4 instanceof Arg$UnitNum$Calc) {
              // Inline function 'kotlin.collections.buildList' call
              // Inline function 'kotlin.collections.buildListInternal' call
              // Inline function 'kotlin.apply' call
              var this_1 = ArrayList$ArrayList_init_$Create$();
              this_1.r(asCodeBlocks(_this__u8e3s4.be_1, indentLevel, VOID, true));
              this_1.h(new CodeBlock(' ' + toString(_this__u8e3s4.de_1) + ' ', CodeElement$Plain$getInstance()));
              this_1.r(asCodeBlocks(_this__u8e3s4.ce_1, indentLevel, VOID, true));
              if (nestedCalc) {
                this_1.l3(0, new CodeBlock('(', CodeElement$Plain$getInstance()));
                this_1.h(new CodeBlock(')', CodeElement$Plain$getInstance()));
              }
              tmp = this_1.d4();
            } else {
              if (_this__u8e3s4 instanceof Arg$UnitNum$Function) {
                tmp = asCodeBlocks(new Arg$Function(_this__u8e3s4.fe_1, _this__u8e3s4.ge_1), indentLevel, VOID, true);
              } else {
                if (_this__u8e3s4 instanceof Arg$UnitNum$Auto) {
                  tmp = listOf(new CodeBlock(_this__u8e3s4.toString(), CodeElement$Property$getInstance()));
                } else {
                  if (_this__u8e3s4 instanceof Arg$NamedArg) {
                    tmp = plus(listOf(new CodeBlock(_this__u8e3s4.qe_1 + ' = ', CodeElement$NamedArg$getInstance())), asCodeBlocks(_this__u8e3s4.re_1, indentLevel));
                  } else {
                    if (_this__u8e3s4 instanceof Arg$Function) {
                      // Inline function 'kotlin.collections.buildList' call
                      // Inline function 'kotlin.collections.buildListInternal' call
                      // Inline function 'kotlin.apply' call
                      var this_2 = ArrayList$ArrayList_init_$Create$();
                      var indents = repeat('\t', indentLevel);
                      this_2.h(new CodeBlock(_this__u8e3s4.te_1, functionType));
                      var tmp_2;
                      // Inline function 'kotlin.collections.isNotEmpty' call
                      if (!_this__u8e3s4.ue_1.s()) {
                        tmp_2 = true;
                      } else {
                        tmp_2 = _this__u8e3s4.ve_1.s();
                      }
                      if (tmp_2) {
                        var longArgs = toString_1(_this__u8e3s4.ue_1).length > 100;
                        var separator = longArgs ? ',\n\t' + indents : ', ';
                        var start = longArgs ? '(\n\t' + indents : '(';
                        var end = longArgs ? '\n' + indents + ')' : ')';
                        this_2.h(new CodeBlock(start, CodeElement$Plain$getInstance()));
                        // Inline function 'kotlin.collections.forEachIndexed' call
                        var index = 0;
                        var _iterator__ex2g4s = _this__u8e3s4.ue_1.i();
                        while (_iterator__ex2g4s.j()) {
                          var item = _iterator__ex2g4s.k();
                          var _unary__edvuaz = index;
                          index = _unary__edvuaz + 1 | 0;
                          var index_0 = checkIndexOverflow(_unary__edvuaz);
                          this_2.r(asCodeBlocks(item, indentLevel + (longArgs ? 1 : 0) | 0));
                          if (index_0 < (_this__u8e3s4.ue_1.l() - 1 | 0)) {
                            this_2.h(new CodeBlock(separator, CodeElement$Plain$getInstance()));
                          }
                        }
                        this_2.h(new CodeBlock(end, CodeElement$Plain$getInstance()));
                      }
                      // Inline function 'kotlin.collections.isNotEmpty' call
                      if (!_this__u8e3s4.ve_1.s()) {
                        this_2.h(new CodeBlock(' {', CodeElement$Plain$getInstance()));
                        var sameLine = _this__u8e3s4.ve_1.l() === 1 && toString_1(single_0(_this__u8e3s4.ve_1)).length < 50;
                        // Inline function 'kotlin.collections.forEach' call
                        var _iterator__ex2g4s_0 = _this__u8e3s4.ve_1.i();
                        while (_iterator__ex2g4s_0.j()) {
                          var element = _iterator__ex2g4s_0.k();
                          this_2.h(new CodeBlock(sameLine ? ' ' : '\n\t' + indents, CodeElement$Plain$getInstance()));
                          this_2.r(element.we(indentLevel + 1 | 0));
                        }
                        this_2.h(new CodeBlock(sameLine ? ' }' : '\n' + indents + '}', CodeElement$Plain$getInstance()));
                      }
                      tmp = this_2.d4();
                    } else {
                      if (_this__u8e3s4 instanceof Arg$ExtensionCall) {
                        tmp = plus(plus_0(asCodeBlocks(_this__u8e3s4.ze_1, indentLevel), new CodeBlock('.', CodeElement$Plain$getInstance())), asCodeBlocks(_this__u8e3s4.af_1, indentLevel, CodeElement$ExtensionFun$getInstance()));
                      } else {
                        throwNoWhenBranchMatchedException(_this__u8e3s4);
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    return tmp;
  }
  function parseCss(css) {
    // Inline function 'kotlin.collections.mapNotNull' call
    var tmp0 = splitIntoCssBlocks(css);
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var selector = element.qb();
      var properties = element.rb();
      var subBlocks = splitIntoCssBlocks(properties);
      var tmp;
      if (subBlocks.s()) {
        tmp = new ParsedStyleBlock(getProperties(properties), selector);
      } else if (startsWith(selector, '@keyframes')) {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(subBlocks, 10));
        var _iterator__ex2g4s_0 = subBlocks.i();
        while (_iterator__ex2g4s_0.j()) {
          var item = _iterator__ex2g4s_0.k();
          var subSelector = item.qb();
          var subProperties = item.rb();
          var tmp$ret$7 = new ParsedStyleBlock(getProperties(subProperties), subSelector);
          destination_0.h(tmp$ret$7);
        }
        var modifiers = destination_0;
        // Inline function 'kotlin.text.trim' call
        var this_0 = substringAfter(selector, '@keyframes');
        var tmp$ret$8 = toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
        tmp = new ParsedKeyframes(tmp$ret$8, modifiers);
      } else {
        tmp = null;
      }
      var tmp0_safe_receiver = tmp;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.h(tmp0_safe_receiver);
      }
    }
    return destination;
  }
  function getProperties(str) {
    // Inline function 'kotlin.collections.mapNotNull' call
    var tmp0 = splitNotInParens(str, Char$__init__impl__fq95zl(59));
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var tmp$ret$4;
      $l$block_0: {
        // Inline function 'kotlin.text.ifEmpty' call
        var this_0 = substringAfterLast(element, ':', '');
        var tmp;
        // Inline function 'kotlin.text.isEmpty' call
        if (charSequenceLength(this_0) === 0) {
          tmp$ret$4 = null;
          break $l$block_0;
        } else {
          tmp = this_0;
        }
        var value = tmp;
        // Inline function 'kotlin.text.trim' call
        var this_1 = substringAfterLast(substringBeforeLast(element, ':'), '{');
        var name = toString_1(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
        if (startsWith(name, '--')) {
          tmp$ret$4 = null;
          break $l$block_0;
        }
        var tmp_0;
        if (startsWith_0(name, Char$__init__impl__fq95zl(45))) {
          tmp_0 = getProperties$argAsStringFallback(name, value);
        } else {
          var tmp_1;
          try {
            var tmp_2 = kebabToCamelCase(name);
            var tmp_3 = lines(replace(value, '!important', ''));
            tmp_1 = parseCssProperty(tmp_2, replace(joinToString_0(tmp_3, ' ', VOID, VOID, VOID, VOID, getProperties$lambda), '  ', ' '));
          } catch ($p) {
            var tmp_4;
            if ($p instanceof Exception) {
              var _unused_var__etf5q3 = $p;
              tmp_4 = getProperties$argAsStringFallback(name, value);
            } else {
              throw $p;
            }
            tmp_1 = tmp_4;
          }
          tmp_0 = tmp_1;
        }
        var parsedProperty = tmp_0;
        tmp$ret$4 = to(parsedProperty.te_1, parsedProperty);
      }
      var tmp0_safe_receiver = tmp$ret$4;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.h(tmp0_safe_receiver);
      }
    }
    return postProcessProperties(destination);
  }
  function splitIntoCssBlocks(_this__u8e3s4) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = splitNotBetween(_this__u8e3s4, setOf(to(new Char(Char$__init__impl__fq95zl(123)), new Char(Char$__init__impl__fq95zl(125)))), setOf(new Char(Char$__init__impl__fq95zl(123))));
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(element)) {
        destination.h(element);
      }
    }
    // Inline function 'kotlin.collections.listOf' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = emptyList();
    var _iterator__ex2g4s_0 = destination.i();
    while (_iterator__ex2g4s_0.j()) {
      var element_0 = _iterator__ex2g4s_0.k();
      var acc = accumulator;
      var tmp0_elvis_lhs = lastOrNull(acc);
      var prev = tmp0_elvis_lhs == null ? to('', '') : tmp0_elvis_lhs;
      // Inline function 'kotlin.text.trim' call
      var this_0 = substringBeforeLast(element_0, '}');
      var properties = toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
      // Inline function 'kotlin.text.trim' call
      var this_1 = substringAfterLast(element_0, '}');
      var nextSelector = toString_1(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
      accumulator = plus_0(plus_0(dropLast(acc, 1), to(prev.lb_1, properties)), to(nextSelector, ''));
    }
    var tmp$ret$5 = accumulator;
    return dropLast(drop(tmp$ret$5, 1), 1);
  }
  function getProperties$argAsStringFallback(name, value) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = listOf_0([name, value]);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var tmp$ret$2 = Arg$Literal$Companion$instance.vd(item);
      destination.h(tmp$ret$2);
    }
    var propertyArgs = destination;
    return new Arg$Function('styleModifier', VOID, listOf(new Arg$Function('property', propertyArgs)));
  }
  function getProperties$lambda(it) {
    // Inline function 'kotlin.text.trim' call
    return toString_1(trim(isCharSequence(it) ? it : THROW_CCE()));
  }
  var CodeElement$static_init_state;
  function CodeElement$static_init() {
    var state = CodeElement$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CodeElement);
    }
    CodeElement$static_init_state = 0;
    try {
      CodeElement$Plain$instance = new CodeElement('Plain', 0);
      CodeElement$Keyword$instance = new CodeElement('Keyword', 1);
      CodeElement$Property$instance = new CodeElement('Property', 2);
      CodeElement$ExtensionFun$instance = new CodeElement('ExtensionFun', 3);
      CodeElement$String$instance = new CodeElement('String', 4);
      CodeElement$Number$instance = new CodeElement('Number', 5);
      CodeElement$NamedArg$instance = new CodeElement('NamedArg', 6);
    } catch ($p) {
      var reason = $p;
      CodeElement$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var CodeElement$Plain$instance;
  var CodeElement$Keyword$instance;
  var CodeElement$Property$instance;
  var CodeElement$ExtensionFun$instance;
  var CodeElement$String$instance;
  var CodeElement$Number$instance;
  var CodeElement$NamedArg$instance;
  function CodeElement$Plain$getInstance() {
    CodeElement$static_init();
    return CodeElement$Plain$instance;
  }
  function CodeElement$Keyword$getInstance() {
    CodeElement$static_init();
    return CodeElement$Keyword$instance;
  }
  function CodeElement$Property$getInstance() {
    CodeElement$static_init();
    return CodeElement$Property$instance;
  }
  function CodeElement$ExtensionFun$getInstance() {
    CodeElement$static_init();
    return CodeElement$ExtensionFun$instance;
  }
  function CodeElement$String$getInstance() {
    CodeElement$static_init();
    return CodeElement$String$instance;
  }
  function CodeElement$Number$getInstance() {
    CodeElement$static_init();
    return CodeElement$Number$instance;
  }
  function CodeElement$NamedArg$getInstance() {
    CodeElement$static_init();
    return CodeElement$NamedArg$instance;
  }
  function CodeElement(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function CodeBlock(text, type) {
    this.cf_1 = text;
    this.df_1 = type;
  }
  protoOf(CodeBlock).toString = function () {
    return this.cf_1;
  };
  function css2kobwebAsCode(rawCSS, extractOutCommonModifiers) {
    extractOutCommonModifiers = extractOutCommonModifiers === VOID ? true : extractOutCommonModifiers;
    // Inline function 'kotlin.apply' call
    var this_0 = toMutableList(css2kobweb(rawCSS, extractOutCommonModifiers).xe());
    var i = 0;
    while (i < (this_0.l() - 1 | 0)) {
      if (this_0.m(i).df_1.equals(this_0.m(i + 1 | 0).df_1)) {
        this_0.n2(i, new CodeBlock(this_0.m(i).cf_1 + this_0.m(i + 1 | 0).cf_1, CodeElement$Plain$getInstance()));
        this_0.z2(i + 1 | 0);
      } else {
        i = i + 1 | 0;
      }
    }
    return this_0;
  }
  function css2kobweb(rawCSS, extractOutCommonModifiers) {
    extractOutCommonModifiers = extractOutCommonModifiers === VOID ? true : extractOutCommonModifiers;
    // Inline function 'kotlin.collections.filterNot' call
    var tmp0 = lines(inlineCssVariables(rawCSS));
    // Inline function 'kotlin.collections.filterNotTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (!(startsWith(element, '@import') || startsWith(element, '@charset') || startsWith(element, '@namespace'))) {
        destination.h(element);
      }
    }
    var tmp0_0 = joinToString_0(destination, '\n');
    // Inline function 'kotlin.text.toRegex' call
    var this_0 = '/\\*[\\s\\S]*?\\*/';
    // Inline function 'kotlin.text.replace' call
    var tmp$ret$4 = Regex$Regex_init_$Create$_0(this_0).j9(tmp0_0, '');
    var cleanedCss = replace_0(tmp$ret$4, Char$__init__impl__fq95zl(39), Char$__init__impl__fq95zl(34));
    // Inline function 'kotlin.collections.ifEmpty' call
    var this_1 = parseCss(cleanedCss);
    var tmp;
    if (this_1.s()) {
      var tmp_0;
      if (contains(cleanedCss, ':')) {
        tmp_0 = new ParsedStyleBlock(getProperties(cleanedCss));
      } else {
        var parsedProperty = parseCssProperty('', cleanedCss);
        var singleArg = singleOrNull(parsedProperty.ue_1);
        var tmp_1;
        var tmp_2;
        if (!(singleArg == null)) {
          var tmp_3;
          if (!(singleArg instanceof Arg$Property)) {
            tmp_3 = true;
          } else {
            tmp_3 = !(singleArg.ne_1 === '');
          }
          tmp_2 = tmp_3;
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          tmp_1 = parsedProperty;
        } else {
          // Inline function 'kotlin.text.trimEnd' call
          var tmp$ret$7 = toString_1(trimEnd(isCharSequence(cleanedCss) ? cleanedCss : THROW_CCE()));
          if (last_1(tmp$ret$7) === Char$__init__impl__fq95zl(123)) {
            tmp_1 = new ParsedCssStyles(listOf(new ParsedCssStyle('', emptyMap())));
          } else {
            tmp_1 = new ParsedStyleBlock(emptyList());
          }
        }
        tmp_0 = tmp_1;
      }
      return tmp_0;
    } else {
      tmp = this_1;
    }
    var cssBySelector = tmp;
    // Inline function 'kotlin.collections.filterIsInstance' call
    // Inline function 'kotlin.collections.filterIsInstanceTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = cssBySelector.i();
    while (_iterator__ex2g4s_0.j()) {
      var element_0 = _iterator__ex2g4s_0.k();
      if (element_0 instanceof ParsedStyleBlock) {
        destination_0.h(element_0);
      }
    }
    // Inline function 'kotlin.run' call
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_1 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = destination_0.i();
    while (_iterator__ex2g4s_1.j()) {
      var element_1 = _iterator__ex2g4s_1.k();
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!element_1.ef_1.s()) {
        destination_1.h(element_1);
      }
    }
    // Inline function 'kotlin.collections.ifEmpty' call
    var tmp_4;
    if (destination_1.s()) {
      tmp_4 = destination_0;
    } else {
      tmp_4 = destination_1;
    }
    var parsedModifiers = tmp_4;
    // Inline function 'kotlin.collections.flatMapIndexed' call
    // Inline function 'kotlin.collections.flatMapIndexedTo' call
    var destination_2 = ArrayList$ArrayList_init_$Create$();
    var index = 0;
    var _iterator__ex2g4s_2 = parsedModifiers.i();
    while (_iterator__ex2g4s_2.j()) {
      var element_2 = _iterator__ex2g4s_2.k();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      var allSelectors = splitNotInParens(element_2.ff_1, Char$__init__impl__fq95zl(44));
      // Inline function 'kotlin.collections.associateWith' call
      var result = LinkedHashMap$LinkedHashMap_init_$Create$_0(coerceAtLeast(mapCapacity(collectionSizeOrDefault(allSelectors, 10)), 16));
      // Inline function 'kotlin.collections.associateWithTo' call
      var _iterator__ex2g4s_3 = allSelectors.i();
      while (_iterator__ex2g4s_3.j()) {
        var element_3 = _iterator__ex2g4s_3.k();
        var tmp_5;
        var tmp_6;
        if (extractOutCommonModifiers) {
          // Inline function 'kotlin.collections.distinctBy' call
          var set = HashSet$HashSet_init_$Create$();
          var list = ArrayList$ArrayList_init_$Create$();
          var _iterator__ex2g4s_4 = allSelectors.i();
          while (_iterator__ex2g4s_4.j()) {
            var e = _iterator__ex2g4s_4.k();
            var key = baseName(e);
            if (set.h(key)) {
              list.h(e);
            }
          }
          tmp_6 = !(list.l() === 1);
        } else {
          tmp_6 = false;
        }
        if (tmp_6) {
          tmp_5 = new StyleModifier$Global('sharedModifier' + index_0, element_2);
        } else {
          if (extractOutCommonModifiers && !(allSelectors.l() === 1)) {
            tmp_5 = new StyleModifier$Local('sharedModifier' + index_0, element_2);
          } else {
            tmp_5 = new StyleModifier$Inline(element_2);
          }
        }
        var tmp$ret$23 = tmp_5;
        result.v3(element_3, tmp$ret$23);
      }
      var list_0 = toList_0(result);
      addAll(destination_2, list_0);
    }
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_7 = css2kobweb$lambda;
    var tmp$ret$27 = new sam$kotlin_Comparator$0_0(tmp_7);
    var tmp0_1 = sortedWith(destination_2, tmp$ret$27);
    // Inline function 'kotlin.collections.fold' call
    var accumulator = emptyList();
    var _iterator__ex2g4s_5 = tmp0_1.i();
    while (_iterator__ex2g4s_5.j()) {
      var element_4 = _iterator__ex2g4s_5.k();
      var acc = accumulator;
      var selector = element_4.qb();
      var modifier = element_4.rb();
      var prev = lastOrNull(acc);
      var tmp_8;
      if ((prev == null ? null : prev.lb_1) === selector) {
        tmp_8 = plus_0(dropLast(acc, 1), to(selector, prev.mb_1.hf(modifier)));
      } else {
        tmp_8 = plus_0(acc, to(selector, modifier));
      }
      accumulator = tmp_8;
    }
    var tmp$ret$28 = accumulator;
    var modifiersBySelector = toMap(tmp$ret$28);
    // Inline function 'kotlin.collections.flatMap' call
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination_3 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_6 = parsedModifiers.i();
    while (_iterator__ex2g4s_6.j()) {
      var element_5 = _iterator__ex2g4s_6.k();
      var list_1 = splitNotInParens(element_5.ff_1, Char$__init__impl__fq95zl(44));
      addAll(destination_3, list_1);
    }
    // Inline function 'kotlin.collections.groupBy' call
    // Inline function 'kotlin.collections.groupByTo' call
    var destination_4 = LinkedHashMap$LinkedHashMap_init_$Create$();
    var _iterator__ex2g4s_7 = destination_3.i();
    while (_iterator__ex2g4s_7.j()) {
      var element_6 = _iterator__ex2g4s_7.k();
      var key_0 = baseName(element_6);
      // Inline function 'kotlin.collections.getOrPut' call
      var value = destination_4.t1(key_0);
      var tmp_9;
      if (value == null) {
        var answer = ArrayList$ArrayList_init_$Create$();
        destination_4.v3(key_0, answer);
        tmp_9 = answer;
      } else {
        tmp_9 = value;
      }
      var list_2 = tmp_9;
      list_2.h(element_6);
    }
    var styles = destination_4;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_5 = ArrayList$ArrayList_init_$Create$_0(styles.l());
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_8 = styles.v().i();
    while (_iterator__ex2g4s_8.j()) {
      var item = _iterator__ex2g4s_8.k();
      // Inline function 'kotlin.collections.component1' call
      var baseName_0 = item.w();
      // Inline function 'kotlin.collections.component2' call
      var selectors = item.x();
      // Inline function 'kotlin.collections.associate' call
      var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(selectors, 10)), 16);
      // Inline function 'kotlin.collections.associateTo' call
      var destination_6 = LinkedHashMap$LinkedHashMap_init_$Create$_0(capacity);
      var _iterator__ex2g4s_9 = selectors.i();
      while (_iterator__ex2g4s_9.j()) {
        var element_7 = _iterator__ex2g4s_9.k();
        var tmp_10;
        if (element_7 === baseName_0) {
          tmp_10 = 'base';
        } else {
          // Inline function 'kotlin.let' call
          var it = substringAfter(element_7, baseName_0);
          var tmp0_elvis_lhs = get_cssRules().t1(it);
          tmp_10 = tmp0_elvis_lhs == null ? 'cssRule("' + replace(it, '"', '\\"') + '")' : tmp0_elvis_lhs;
        }
        var cleanedUpName = tmp_10;
        // Inline function 'kotlin.collections.plusAssign' call
        var pair = to(cleanedUpName, ensureNotNull(modifiersBySelector.t1(element_7)));
        destination_6.v3(pair.lb_1, pair.mb_1);
      }
      var modifiers = destination_6;
      var styleName = replace(kebabToPascalCase(substringAfter(substringAfter(baseName_0, '.'), '#')), '*', 'All');
      var tmp$ret$41 = new ParsedCssStyle(styleName, modifiers);
      destination_5.h(tmp$ret$41);
    }
    // Inline function 'kotlin.let' call
    var parsedStyles = new ParsedCssStyles(destination_5);
    // Inline function 'kotlin.collections.filterIsInstance' call
    // Inline function 'kotlin.collections.filterIsInstanceTo' call
    var destination_7 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_10 = cssBySelector.i();
    while (_iterator__ex2g4s_10.j()) {
      var element_8 = _iterator__ex2g4s_10.k();
      if (element_8 instanceof ParsedKeyframes) {
        destination_7.h(element_8);
      }
    }
    var keyframes = destination_7;
    return keyframes.s() ? parsedStyles : new ParsedBlocks(parsedStyles, keyframes);
  }
  function inlineCssVariables(css) {
    var cssVarPattern = Regex$Regex_init_$Create$_0('--([\\w-]+):\\s*([^;]+);');
    var newCss = css;
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = reversed(toList_1(cssVarPattern.i9(css))).i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      // Inline function 'kotlin.text.trim' call
      var this_0 = element.ha().m(1);
      var varName = toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
      // Inline function 'kotlin.text.trim' call
      var this_1 = element.ha().m(2);
      var varValue = toString_1(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
      newCss = replace(newCss, 'var(--' + varName + ')', varValue);
    }
    return newCss;
  }
  function baseName(_this__u8e3s4) {
    // Inline function 'kotlin.let' call
    var it = substringBefore(substringBefore(_this__u8e3s4, ':'), ' ');
    var tmp;
    if (startsWith_0(it, Char$__init__impl__fq95zl(46))) {
      var tmp0 = Char$__init__impl__fq95zl(46);
      // Inline function 'kotlin.text.plus' call
      var other = substringBefore_0(drop_0(it, 1), Char$__init__impl__fq95zl(46));
      tmp = toString(tmp0) + other;
    } else {
      tmp = it;
    }
    return tmp;
  }
  function sam$kotlin_Comparator$0_0(function_0) {
    this.if_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_0).ja = function (a, b) {
    return this.if_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
    return this.ja(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).g2 = function () {
    return this.if_1;
  };
  protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, Comparator)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.g2(), other.g2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
    return hashCode_0(this.g2());
  };
  function css2kobweb$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.lb_1;
    var tmp$ret$2 = b.lb_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function CssParseResult() {
  }
  function ParsedStyleBlock$ParsedStyleBlock$toString$lambda(it) {
    return it.cf_1;
  }
  function ParsedStyleBlock(properties, label) {
    label = label === VOID ? '' : label;
    this.ef_1 = properties;
    this.ff_1 = label;
  }
  protoOf(ParsedStyleBlock).we = function (indentLevel) {
    var indents = repeat('\t', indentLevel);
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = this.ef_1;
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var list = plus(listOf(new CodeBlock('\n\t' + indents + '.', CodeElement$Plain$getInstance())), asCodeBlocks(element, indentLevel + 1 | 0, CodeElement$ExtensionFun$getInstance()));
      addAll(destination, list);
    }
    var coloredModifiers = destination;
    return plus(listOf(new CodeBlock(indents + 'Modifier', CodeElement$Plain$getInstance())), coloredModifiers);
  };
  protoOf(ParsedStyleBlock).toString = function () {
    var tmp = this.xe();
    return joinToString_0(tmp, '', VOID, VOID, VOID, VOID, ParsedStyleBlock$ParsedStyleBlock$toString$lambda);
  };
  function ParsedKeyframes$ParsedKeyframes$toString$lambda(it) {
    return it.cf_1;
  }
  function ParsedKeyframes(name, modifiers) {
    this.jf_1 = name;
    this.kf_1 = modifiers;
  }
  protoOf(ParsedKeyframes).we = function (indentLevel) {
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList$ArrayList_init_$Create$();
    this_0.h(new CodeBlock('val ', CodeElement$Keyword$getInstance()));
    this_0.h(new CodeBlock(kebabToPascalCase(this.jf_1), CodeElement$Property$getInstance()));
    this_0.h(new CodeBlock(' = Keyframes {\n', CodeElement$Plain$getInstance()));
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = this.kf_1.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      this_0.h(new CodeBlock('\t', CodeElement$Plain$getInstance()));
      // Inline function 'kotlin.collections.mapNotNull' call
      var tmp0 = split(element.ff_1, charArrayOf([Char$__init__impl__fq95zl(44)]));
      // Inline function 'kotlin.collections.mapNotNullTo' call
      var destination = ArrayList$ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_0 = tmp0.i();
      while (_iterator__ex2g4s_0.j()) {
        var element_0 = _iterator__ex2g4s_0.k();
        var tmp = Arg$UnitNum$Companion$getInstance();
        // Inline function 'kotlin.text.trim' call
        var tmp$ret$11 = toString_1(trim(isCharSequence(element_0) ? element_0 : THROW_CCE()));
        var tmp0_safe_receiver = tmp.ie(tmp$ret$11);
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          destination.h(tmp0_safe_receiver);
        }
      }
      var labelParts = destination;
      if (element.ff_1 === 'from' || element.ff_1 === 'to') {
        this_0.h(new CodeBlock(element.ff_1, CodeElement$Plain$getInstance()));
      } else if (labelParts.l() === 1) {
        this_0.r(asCodeBlocks(single_0(labelParts), 1));
      } else {
        this_0.r((new Arg$Function('each', labelParts)).we(1));
      }
      this_0.h(new CodeBlock(' {\n', CodeElement$Plain$getInstance()));
      this_0.r(element.we(2));
      this_0.h(new CodeBlock('\n\t}\n', CodeElement$Plain$getInstance()));
    }
    this_0.h(new CodeBlock('}\n', CodeElement$Plain$getInstance()));
    return this_0.d4();
  };
  protoOf(ParsedKeyframes).toString = function () {
    var tmp = this.xe();
    return joinToString_0(tmp, '', VOID, VOID, VOID, VOID, ParsedKeyframes$ParsedKeyframes$toString$lambda);
  };
  function ParsedCssStyles$ParsedCssStyles$toString$lambda(it) {
    return it.cf_1;
  }
  function ParsedCssStyles(styles) {
    this.lf_1 = styles;
  }
  protoOf(ParsedCssStyles).we = function (indentLevel) {
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = this.lf_1;
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      // Inline function 'kotlin.collections.flatMap' call
      var tmp0_0 = element.nf_1.v1();
      // Inline function 'kotlin.collections.flatMapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = tmp0_0.i();
      while (_iterator__ex2g4s_0.j()) {
        var element_0 = _iterator__ex2g4s_0.k();
        // Inline function 'io.github.opletter.css2kobweb.filterModifiers' call
        var tmp;
        if (element_0 instanceof StyleModifier$Composite) {
          // Inline function 'kotlin.collections.filterIsInstance' call
          var tmp0_1 = element_0.pf_1;
          // Inline function 'kotlin.collections.filterIsInstanceTo' call
          var destination_1 = ArrayList$ArrayList_init_$Create$();
          var _iterator__ex2g4s_1 = tmp0_1.i();
          while (_iterator__ex2g4s_1.j()) {
            var element_1 = _iterator__ex2g4s_1.k();
            if (element_1 instanceof StyleModifier$Global) {
              destination_1.h(element_1);
            }
          }
          tmp = destination_1;
        } else {
          if (element_0 instanceof StyleModifier$Global) {
            tmp = listOf(element_0);
          } else {
            tmp = emptyList();
          }
        }
        var list = tmp;
        addAll(destination_0, list);
      }
      var list_0 = destination_0;
      addAll(destination, list_0);
    }
    // Inline function 'kotlin.collections.distinctBy' call
    var set = HashSet$HashSet_init_$Create$();
    var list_1 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_2 = destination.i();
    while (_iterator__ex2g4s_2.j()) {
      var e = _iterator__ex2g4s_2.k();
      var key = e.gf_1;
      if (set.h(key)) {
        list_1.h(e);
      }
    }
    // Inline function 'kotlin.collections.flatMap' call
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination_2 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_3 = list_1.i();
    while (_iterator__ex2g4s_3.j()) {
      var element_2 = _iterator__ex2g4s_3.k();
      var list_2 = plus_0(plus(listOf_0([new CodeBlock('private val ', CodeElement$Keyword$getInstance()), new CodeBlock(element_2.gf_1 + ' = ', CodeElement$Plain$getInstance())]), element_2.rf_1.xe()), new CodeBlock('\n', CodeElement$Plain$getInstance()));
      addAll(destination_2, list_2);
    }
    var globalModifierCode = destination_2;
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0_2 = this.lf_1;
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination_3 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_4 = tmp0_2.i();
    while (_iterator__ex2g4s_4.j()) {
      var element_3 = _iterator__ex2g4s_4.k();
      var list_3 = element_3.sf();
      addAll(destination_3, list_3);
    }
    var stylesCode = destination_3;
    return plus(globalModifierCode, stylesCode);
  };
  protoOf(ParsedCssStyles).toString = function () {
    var tmp = this.xe();
    return joinToString_0(tmp, '', VOID, VOID, VOID, VOID, ParsedCssStyles$ParsedCssStyles$toString$lambda);
  };
  function ParsedBlocks$ParsedBlocks$toString$lambda(it) {
    return it.cf_1;
  }
  function ParsedBlocks(styles, keyframes) {
    this.tf_1 = styles;
    this.uf_1 = keyframes;
  }
  protoOf(ParsedBlocks).we = function (indentLevel) {
    var tmp = this.tf_1.xe();
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = this.uf_1;
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var list = element.xe();
      addAll(destination, list);
    }
    return plus(tmp, destination);
  };
  protoOf(ParsedBlocks).toString = function () {
    var tmp = this.xe();
    return joinToString_0(tmp, '', VOID, VOID, VOID, VOID, ParsedBlocks$ParsedBlocks$toString$lambda);
  };
  function ParsedCssStyle$ParsedCssStyle$toString$lambda(it) {
    return it.cf_1;
  }
  function ParsedCssStyle(name, modifiers) {
    this.mf_1 = name;
    this.nf_1 = modifiers;
  }
  protoOf(ParsedCssStyle).sf = function () {
    var onlyBaseStyle = this.nf_1.l() === 1 && first(this.nf_1.u1()) === 'base';
    var styleText = listOfNotNull([new CodeBlock('val ', CodeElement$Keyword$getInstance()), new CodeBlock(this.mf_1 + 'Style', CodeElement$Property$getInstance()), new CodeBlock(' = CssStyle' + (onlyBaseStyle ? '.' : ''), CodeElement$Plain$getInstance()), onlyBaseStyle ? new CodeBlock('base', CodeElement$ExtensionFun$getInstance()) : null, new CodeBlock(' {\n', CodeElement$Plain$getInstance())]);
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = this.nf_1.v1();
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      // Inline function 'io.github.opletter.css2kobweb.filterModifiers' call
      var tmp;
      if (element instanceof StyleModifier$Composite) {
        // Inline function 'kotlin.collections.filterIsInstance' call
        var tmp0_0 = element.pf_1;
        // Inline function 'kotlin.collections.filterIsInstanceTo' call
        var destination_0 = ArrayList$ArrayList_init_$Create$();
        var _iterator__ex2g4s_0 = tmp0_0.i();
        while (_iterator__ex2g4s_0.j()) {
          var element_0 = _iterator__ex2g4s_0.k();
          if (element_0 instanceof StyleModifier$Local) {
            destination_0.h(element_0);
          }
        }
        tmp = destination_0;
      } else {
        if (element instanceof StyleModifier$Local) {
          tmp = listOf(element);
        } else {
          tmp = emptyList();
        }
      }
      var list = tmp;
      addAll(destination, list);
    }
    // Inline function 'kotlin.collections.distinctBy' call
    var set = HashSet$HashSet_init_$Create$();
    var list_0 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_1 = destination.i();
    while (_iterator__ex2g4s_1.j()) {
      var e = _iterator__ex2g4s_1.k();
      var key = e.gf_1;
      if (set.h(key)) {
        list_0.h(e);
      }
    }
    // Inline function 'kotlin.collections.flatMap' call
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination_1 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_2 = list_0.i();
    while (_iterator__ex2g4s_2.j()) {
      var element_1 = _iterator__ex2g4s_2.k();
      // Inline function 'kotlin.let' call
      var it = element_1.wf_1.we(1);
      var modifierText = plus(listOf(new CodeBlock('Modifier', CodeElement$Plain$getInstance())), drop(it, 1));
      var selectorText = listOf_0([new CodeBlock('\tval ', CodeElement$Keyword$getInstance()), new CodeBlock(element_1.gf_1 + ' = ', CodeElement$Plain$getInstance())]);
      var list_1 = plus_0(plus(selectorText, modifierText), new CodeBlock('\n', CodeElement$Plain$getInstance()));
      addAll(destination_1, list_1);
    }
    var localModifierCode = destination_1;
    var tmp_0;
    if (onlyBaseStyle) {
      tmp_0 = plus_0(ensureNotNull(this.nf_1.t1('base')).we(1), new CodeBlock('\n', CodeElement$Plain$getInstance()));
    } else {
      // Inline function 'kotlin.collections.flatMap' call
      var tmp0_1 = this.nf_1;
      // Inline function 'kotlin.collections.flatMapTo' call
      var destination_2 = ArrayList$ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s_3 = tmp0_1.v().i();
      while (_iterator__ex2g4s_3.j()) {
        var element_2 = _iterator__ex2g4s_3.k();
        // Inline function 'kotlin.collections.component1' call
        var selectorName = element_2.w();
        // Inline function 'kotlin.collections.component2' call
        var modifier = element_2.x();
        var tmp_1;
        if (startsWith(selectorName, 'cssRule(')) {
          tmp_1 = listOf_0([new CodeBlock('\tcssRule(', CodeElement$Plain$getInstance()), new CodeBlock(parenContents(selectorName), CodeElement$String$getInstance()), new CodeBlock(') {\n', CodeElement$Plain$getInstance())]);
        } else {
          tmp_1 = listOf(new CodeBlock('\t' + selectorName + ' {\n', CodeElement$Plain$getInstance()));
        }
        var selector = tmp_1;
        var list_2 = plus_0(plus(selector, modifier.we(2)), new CodeBlock('\n\t}\n', CodeElement$Plain$getInstance()));
        addAll(destination_2, list_2);
      }
      tmp_0 = destination_2;
    }
    var modifierText_0 = tmp_0;
    return plus_0(plus(plus(styleText, localModifierCode), modifierText_0), new CodeBlock('}\n', CodeElement$Plain$getInstance()));
  };
  protoOf(ParsedCssStyle).toString = function () {
    var tmp = this.sf();
    return joinToString_0(tmp, '', VOID, VOID, VOID, VOID, ParsedCssStyle$ParsedCssStyle$toString$lambda);
  };
  function postProcessProperties(_this__u8e3s4) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(_this__u8e3s4, 10));
    var _iterator__ex2g4s = _this__u8e3s4.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var newProp = intoShorthandLambdaProperty(item.mb_1);
      var tmp$ret$2 = to(newProp.te_1, newProp);
      destination.h(tmp$ret$2);
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = combineAnimationModifiers(combineBackgroundModifiers(combineBackgroundPosition(combineTransitionModifiers(combineDirectionalModifiers(combineDirectionalModifiers(replaceKeysIfEqual(replaceKeysIfEqual(replaceKeysIfEqual(combineLambdaModifiers(destination), setOf_0(['width', 'height']), 'size'), setOf_0(['minWidth', 'minHeight']), 'minSize'), setOf_0(['maxWidth', 'maxHeight']), 'maxSize'), 'margin'), 'padding'))))).v1();
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_0 = this_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var item_0 = _iterator__ex2g4s_0.k();
      // Inline function 'kotlin.collections.find' call
      var tmp0 = setOf_0(['width', 'height', 'size']);
      var tmp$ret$7;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_1 = tmp0.i();
        while (_iterator__ex2g4s_1.j()) {
          var element = _iterator__ex2g4s_1.k();
          if (element === item_0.te_1) {
            tmp$ret$7 = element;
            break $l$block;
          }
        }
        tmp$ret$7 = null;
      }
      var matchedFunction = tmp$ret$7;
      var tmp;
      if (!(matchedFunction == null) && equals(singleOrNull(item_0.ue_1), Arg$UnitNum$Companion$getInstance().ke('100%'))) {
        // Inline function 'kotlin.text.replaceFirstChar' call
        var tmp_0;
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(matchedFunction) > 0) {
          // Inline function 'kotlin.text.uppercase' call
          var this_1 = charCodeAt(matchedFunction, 0);
          // Inline function 'kotlin.js.asDynamic' call
          // Inline function 'kotlin.js.unsafeCast' call
          var tmp$ret$11 = toString(this_1).toUpperCase();
          tmp_0 = toString_1(tmp$ret$11) + substring(matchedFunction, 1);
        } else {
          tmp_0 = matchedFunction;
        }
        var tmp$ret$9 = tmp_0;
        tmp = new Arg$Function('fillMax' + tmp$ret$9);
      } else {
        tmp = item_0;
      }
      var tmp$ret$5 = tmp;
      destination_0.h(tmp$ret$5);
    }
    return destination_0;
  }
  function combineLambdaModifiers(_this__u8e3s4) {
    // Inline function 'kotlin.collections.groupBy' call
    // Inline function 'kotlin.collections.groupByTo' call
    var destination = LinkedHashMap$LinkedHashMap_init_$Create$();
    var _iterator__ex2g4s = _this__u8e3s4.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var key = element.lb_1;
      // Inline function 'kotlin.collections.getOrPut' call
      var value = destination.t1(key);
      var tmp;
      if (value == null) {
        var answer = ArrayList$ArrayList_init_$Create$();
        destination.v3(key, answer);
        tmp = answer;
      } else {
        tmp = value;
      }
      var list = tmp;
      var tmp$ret$5 = element.mb_1;
      list.h(tmp$ret$5);
    }
    // Inline function 'kotlin.collections.mapValues' call
    // Inline function 'kotlin.collections.mapValuesTo' call
    var destination_0 = LinkedHashMap$LinkedHashMap_init_$Create$_0(mapCapacity(destination.l()));
    // Inline function 'kotlin.collections.associateByTo' call
    var _iterator__ex2g4s_0 = destination.v().i();
    while (_iterator__ex2g4s_0.j()) {
      var element_0 = _iterator__ex2g4s_0.k();
      var tmp_0 = element_0.w();
      // Inline function 'kotlin.collections.component1' call
      var name = element_0.w();
      // Inline function 'kotlin.collections.component2' call
      var properties = element_0.x();
      var tmp_1;
      var tmp$ret$13;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp_2;
        if (isInterface(properties, Collection)) {
          tmp_2 = properties.s();
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          tmp$ret$13 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s_1 = properties.i();
        while (_iterator__ex2g4s_1.j()) {
          var element_1 = _iterator__ex2g4s_1.k();
          if (!element_1.ue_1.s()) {
            tmp$ret$13 = false;
            break $l$block_0;
          }
        }
        tmp$ret$13 = true;
      }
      if (tmp$ret$13) {
        // Inline function 'kotlin.collections.flatMap' call
        // Inline function 'kotlin.collections.flatMapTo' call
        var destination_1 = ArrayList$ArrayList_init_$Create$();
        var _iterator__ex2g4s_2 = properties.i();
        while (_iterator__ex2g4s_2.j()) {
          var element_2 = _iterator__ex2g4s_2.k();
          var list_0 = element_2.ve_1;
          addAll(destination_1, list_0);
        }
        tmp_1 = new Arg$Function(name, VOID, destination_1);
      } else {
        tmp_1 = last(properties);
      }
      var tmp$ret$10 = tmp_1;
      destination_0.v3(tmp_0, tmp$ret$10);
    }
    return destination_0;
  }
  function combineBackgroundPosition(_this__u8e3s4) {
    var posKey = 'backgroundPosition';
    var tmp0_safe_receiver = _this__u8e3s4.t1(posKey + 'X');
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ue_1;
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : single_0(tmp1_safe_receiver);
    var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.toString();
    // Inline function 'kotlin.collections.orEmpty' call
    var tmp0_elvis_lhs = tmp3_safe_receiver == null ? null : splitNotInParens(tmp3_safe_receiver, Char$__init__impl__fq95zl(44));
    var x = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
    var tmp4_safe_receiver = _this__u8e3s4.t1(posKey + 'Y');
    var tmp5_safe_receiver = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.ue_1;
    var tmp6_safe_receiver = tmp5_safe_receiver == null ? null : single_0(tmp5_safe_receiver);
    var tmp7_safe_receiver = tmp6_safe_receiver == null ? null : tmp6_safe_receiver.toString();
    // Inline function 'kotlin.collections.orEmpty' call
    var tmp0_elvis_lhs_0 = tmp7_safe_receiver == null ? null : splitNotInParens(tmp7_safe_receiver, Char$__init__impl__fq95zl(44));
    var y = tmp0_elvis_lhs_0 == null ? emptyList() : tmp0_elvis_lhs_0;
    if (x.s() && y.s())
      return _this__u8e3s4;
    var tmp;
    if (x.l() >= y.l()) {
      // Inline function 'kotlin.collections.mapIndexed' call
      // Inline function 'kotlin.collections.mapIndexedTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(x, 10));
      var index = 0;
      var _iterator__ex2g4s = x.i();
      while (_iterator__ex2g4s.j()) {
        var item = _iterator__ex2g4s.k();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        var index_0 = checkIndexOverflow(_unary__edvuaz);
        var tmp0_safe_receiver_0 = getOrNull(y, index_0);
        // Inline function 'kotlin.text.orEmpty' call
        var tmp0_elvis_lhs_1 = tmp0_safe_receiver_0 == null ? null : combineBackgroundPosition$toTwoValue(tmp0_safe_receiver_0, 'top');
        var yValue = tmp0_elvis_lhs_1 == null ? '' : tmp0_elvis_lhs_1;
        var tmp$ret$4 = position(Arg$Function$Companion$instance, combineBackgroundPosition$toTwoValue(item, 'left') + ' ' + yValue);
        destination.h(tmp$ret$4);
      }
      tmp = destination;
    } else {
      // Inline function 'kotlin.collections.mapIndexed' call
      // Inline function 'kotlin.collections.mapIndexedTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(y, 10));
      var index_1 = 0;
      var _iterator__ex2g4s_0 = y.i();
      while (_iterator__ex2g4s_0.j()) {
        var item_0 = _iterator__ex2g4s_0.k();
        var _unary__edvuaz_0 = index_1;
        index_1 = _unary__edvuaz_0 + 1 | 0;
        var index_2 = checkIndexOverflow(_unary__edvuaz_0);
        var tmp0_elvis_lhs_2 = getOrNull(x, index_2);
        var tmp1_elvis_lhs = tmp0_elvis_lhs_2 == null ? lastOrNull(x) : tmp0_elvis_lhs_2;
        var xValue = combineBackgroundPosition$toTwoValue(tmp1_elvis_lhs == null ? 'left 50%' : tmp1_elvis_lhs, 'left');
        var tmp$ret$8 = position(Arg$Function$Companion$instance, xValue + ' ' + combineBackgroundPosition$toTwoValue(item_0, 'top'));
        destination_0.h(tmp$ret$8);
      }
      tmp = destination_0;
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = tmp;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_1 = this_0.i();
    while (_iterator__ex2g4s_1.j()) {
      var item_1 = _iterator__ex2g4s_1.k();
      var tmp$ret$11 = Arg$Function$Function_init_$Create$('BackgroundPosition.of', item_1);
      destination_1.h(tmp$ret$11);
    }
    var backgroundPositions = destination_1;
    var newProperty = new Arg$Function(posKey, backgroundPositions);
    return plus_1(minus_0(minus_0(_this__u8e3s4, posKey + 'X'), posKey + 'Y'), to(newProperty.te_1, newProperty));
  }
  function combineBackgroundModifiers(_this__u8e3s4) {
    var existingBackground = _this__u8e3s4.t1('background');
    var tmp1_safe_receiver = existingBackground == null ? null : existingBackground.ue_1;
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.dropWhile' call
      var yielding = false;
      var list = ArrayList$ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp1_safe_receiver.i();
      while (_iterator__ex2g4s.j()) {
        var item = _iterator__ex2g4s.k();
        if (yielding) {
          list.h(item);
        } else {
          if (!!startsWith(item.toString(), 'CSS')) {
            list.h(item);
            yielding = true;
          }
        }
      }
      tmp = list;
    }
    var tmp2_safe_receiver = tmp;
    var tmp_0;
    if (tmp2_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.collections.ifEmpty' call
      var tmp_1;
      if (tmp2_safe_receiver.s()) {
        tmp_1 = null;
      } else {
        tmp_1 = tmp2_safe_receiver;
      }
      tmp_0 = tmp_1;
    }
    var tmp3_safe_receiver = tmp_0;
    var existingBackgroundArgs = tmp3_safe_receiver == null ? null : reversed(tmp3_safe_receiver);
    var propertyKeys = setOf_0(['backgroundImage', 'backgroundRepeat', 'backgroundSize', 'backgroundPosition', 'backgroundBlendMode', 'backgroundOrigin', 'backgroundClip', 'backgroundAttachment']);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(propertyKeys, 10));
    var _iterator__ex2g4s_0 = propertyKeys.i();
    while (_iterator__ex2g4s_0.j()) {
      var item_0 = _iterator__ex2g4s_0.k();
      var tmp$ret$6 = combineBackgroundModifiers$getArgName(item_0);
      destination.h(tmp$ret$6);
    }
    var argNames = destination;
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_1 = propertyKeys.i();
    while (_iterator__ex2g4s_1.j()) {
      var element = _iterator__ex2g4s_1.k();
      var tmp0_safe_receiver = _this__u8e3s4.t1(element);
      var tmp_2;
      if (tmp0_safe_receiver == null) {
        tmp_2 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_2 = to(element, tmp0_safe_receiver.ue_1);
      }
      var tmp0_safe_receiver_0 = tmp_2;
      if (tmp0_safe_receiver_0 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination_0.h(tmp0_safe_receiver_0);
      }
    }
    var propertyValues = toMap(destination_0);
    var tmp_3;
    if (propertyValues.s()) {
      tmp_3 = true;
    } else {
      var tmp_4;
      if (existingBackgroundArgs == null) {
        var tmp0 = propertyValues.v1();
        var tmp$ret$16;
        $l$block_0: {
          // Inline function 'kotlin.collections.all' call
          var tmp_5;
          if (isInterface(tmp0, Collection)) {
            tmp_5 = tmp0.s();
          } else {
            tmp_5 = false;
          }
          if (tmp_5) {
            tmp$ret$16 = true;
            break $l$block_0;
          }
          var _iterator__ex2g4s_2 = tmp0.i();
          while (_iterator__ex2g4s_2.j()) {
            var element_0 = _iterator__ex2g4s_2.k();
            if (!(element_0.l() === 1)) {
              tmp$ret$16 = false;
              break $l$block_0;
            }
          }
          tmp$ret$16 = true;
        }
        tmp_4 = tmp$ret$16;
      } else {
        tmp_4 = false;
      }
      tmp_3 = tmp_4;
    }
    if (tmp_3)
      return _this__u8e3s4;
    var tmp4_safe_receiver = propertyValues.t1('backgroundImage');
    var tmp5_elvis_lhs = tmp4_safe_receiver == null ? null : get_indices(tmp4_safe_receiver);
    var tmp_6;
    if (tmp5_elvis_lhs == null) {
      tmp_6 = existingBackgroundArgs == null ? null : get_indices(existingBackgroundArgs);
    } else {
      tmp_6 = tmp5_elvis_lhs;
    }
    var layerIndices = tmp_6;
    var tmp_7;
    if (layerIndices == null) {
      tmp_7 = null;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(layerIndices, 10));
      var inductionVariable = layerIndices.lc_1;
      var last = layerIndices.mc_1;
      var step = layerIndices.nc_1;
      if (step > 0 && inductionVariable <= last || (step < 0 && last <= inductionVariable))
        do {
          var item_1 = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          var index = item_1;
          // Inline function 'kotlin.collections.mapNotNull' call
          // Inline function 'kotlin.collections.mapNotNullTo' call
          var destination_2 = ArrayList$ArrayList_init_$Create$();
          // Inline function 'kotlin.collections.forEach' call
          // Inline function 'kotlin.collections.iterator' call
          var _iterator__ex2g4s_3 = propertyValues.v().i();
          while (_iterator__ex2g4s_3.j()) {
            var element_1 = _iterator__ex2g4s_3.k();
            var tmp$ret$26;
            $l$block_1: {
              // Inline function 'kotlin.collections.component1' call
              var prop = element_1.w();
              // Inline function 'kotlin.collections.component2' call
              var args = element_1.x();
              var tmp0_elvis_lhs = getOrNull(args, index);
              var tmp_8;
              if (tmp0_elvis_lhs == null) {
                tmp$ret$26 = null;
                break $l$block_1;
              } else {
                tmp_8 = tmp0_elvis_lhs;
              }
              var originalArg = tmp_8;
              var tmp_9;
              var tmp_10;
              if (prop === 'backgroundImage') {
                tmp_10 = originalArg instanceof Arg$Function;
              } else {
                tmp_10 = false;
              }
              if (tmp_10) {
                tmp_9 = originalArg.te_1 === 'url' ? Arg$Function$Function_init_$Create$('BackgroundImage.of', originalArg) : new Arg$ExtensionCall(originalArg, new Arg$Function('toImage'));
              } else {
                tmp_9 = originalArg;
              }
              var adjustedArg = tmp_9;
              tmp$ret$26 = new Arg$NamedArg(combineBackgroundModifiers$getArgName(prop), adjustedArg);
            }
            var tmp0_safe_receiver_1 = tmp$ret$26;
            if (tmp0_safe_receiver_1 == null)
              null;
            else {
              // Inline function 'kotlin.let' call
              destination_2.h(tmp0_safe_receiver_1);
            }
          }
          var args_0 = destination_2;
          var tmp_11 = existingBackgroundArgs == null ? null : existingBackgroundArgs.m(index);
          var tmp1_safe_receiver_0 = tmp_11 == null || tmp_11 instanceof Arg$Function ? tmp_11 : THROW_CCE();
          // Inline function 'kotlin.collections.orEmpty' call
          var tmp0_elvis_lhs_0 = tmp1_safe_receiver_0 == null ? null : tmp1_safe_receiver_0.ue_1;
          var existingArgs = tmp0_elvis_lhs_0 == null ? emptyList() : tmp0_elvis_lhs_0;
          // Inline function 'kotlin.collections.sortedBy' call
          var this_0 = plus(existingArgs, args_0);
          // Inline function 'kotlin.comparisons.compareBy' call
          var tmp_12 = combineBackgroundModifiers$lambda(argNames);
          var tmp$ret$33 = new sam$kotlin_Comparator$0_1(tmp_12);
          var combinedArgs = sortedWith(this_0, tmp$ret$33);
          var tmp$ret$20 = new Arg$Function('Background.of', combinedArgs);
          destination_1.h(tmp$ret$20);
        }
         while (!(item_1 === last));
      tmp_7 = destination_1;
    }
    // Inline function 'kotlin.collections.orEmpty' call
    var tmp0_elvis_lhs_1 = tmp_7;
    var tmp$ret$34 = tmp0_elvis_lhs_1 == null ? emptyList() : tmp0_elvis_lhs_1;
    var backgroundProperties = reversed(tmp$ret$34);
    var tmp8_safe_receiver = _this__u8e3s4.t1('backgroundColor');
    var tmp9_elvis_lhs = tmp8_safe_receiver == null ? null : tmp8_safe_receiver.ue_1;
    var tmp_13;
    if (tmp9_elvis_lhs == null) {
      var tmp11_safe_receiver = existingBackground == null ? null : existingBackground.ue_1;
      // Inline function 'kotlin.takeIf' call
      var this_1 = tmp11_safe_receiver == null ? null : firstOrNull(tmp11_safe_receiver);
      var tmp_14;
      if (!startsWith(toString_0(this_1), 'CSS')) {
        tmp_14 = this_1;
      } else {
        tmp_14 = null;
      }
      var tmp$ret$35 = tmp_14;
      tmp_13 = listOfNotNull_0(tmp$ret$35);
    } else {
      tmp_13 = tmp9_elvis_lhs;
    }
    var color = tmp_13;
    var newProperty = new Arg$Function('background', plus(color, backgroundProperties));
    return plus_1(minus_0(minus_1(_this__u8e3s4, propertyKeys), 'backgroundColor'), to(newProperty.te_1, newProperty));
  }
  function combineAnimationModifiers(_this__u8e3s4) {
    var existingAnimation = _this__u8e3s4.t1('animation');
    var tmp1_safe_receiver = existingAnimation == null ? null : existingAnimation.ue_1;
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.ifEmpty' call
      var tmp_0;
      if (tmp1_safe_receiver.s()) {
        tmp_0 = null;
      } else {
        tmp_0 = tmp1_safe_receiver;
      }
      tmp = tmp_0;
    }
    var existingAnimationArgs = tmp;
    var propertyKeys = setOf_0(['animationName', 'animationDuration', 'animationTimingFunction', 'animationDelay', 'animationIterationCount', 'animationDirection', 'animationFillMode', 'animationPlayState']);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(propertyKeys, 10));
    var _iterator__ex2g4s = propertyKeys.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var tmp$ret$4 = combineAnimationModifiers$getArgName(item);
      destination.h(tmp$ret$4);
    }
    var argNames = destination;
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_0 = propertyKeys.i();
    while (_iterator__ex2g4s_0.j()) {
      var element = _iterator__ex2g4s_0.k();
      var tmp0_safe_receiver = _this__u8e3s4.t1(element);
      var tmp_1;
      if (tmp0_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_1 = to(element, tmp0_safe_receiver.ue_1);
      }
      var tmp0_safe_receiver_0 = tmp_1;
      if (tmp0_safe_receiver_0 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination_0.h(tmp0_safe_receiver_0);
      }
    }
    var propertyValues = toMap(destination_0);
    if (propertyValues.s() && existingAnimation == null)
      return _this__u8e3s4;
    var tmp2_safe_receiver = firstOrNull_0(propertyValues.v1());
    var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : get_indices(tmp2_safe_receiver);
    // Inline function 'kotlin.collections.map' call
    var this_0 = tmp3_elvis_lhs == null ? numberRangeToNumber(0, 0) : tmp3_elvis_lhs;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var inductionVariable = this_0.lc_1;
    var last = this_0.mc_1;
    if (inductionVariable <= last)
      do {
        var item_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var index = item_0;
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_2 = ArrayList$ArrayList_init_$Create$_0(propertyValues.l());
        // Inline function 'kotlin.collections.iterator' call
        var _iterator__ex2g4s_1 = propertyValues.v().i();
        while (_iterator__ex2g4s_1.j()) {
          var item_1 = _iterator__ex2g4s_1.k();
          // Inline function 'kotlin.collections.component1' call
          var prop = item_1.w();
          // Inline function 'kotlin.collections.component2' call
          var args = item_1.x();
          var tmp$ret$20 = new Arg$NamedArg(combineAnimationModifiers$getArgName(prop), args.m(index));
          destination_2.h(tmp$ret$20);
        }
        var args_0 = destination_2;
        var tmp_2 = existingAnimationArgs == null ? null : existingAnimationArgs.m(index);
        var tmp1_safe_receiver_0 = tmp_2 == null || tmp_2 instanceof Arg$Function ? tmp_2 : THROW_CCE();
        // Inline function 'kotlin.collections.orEmpty' call
        var tmp0_elvis_lhs = tmp1_safe_receiver_0 == null ? null : tmp1_safe_receiver_0.ue_1;
        var existingArgs = tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
        // Inline function 'kotlin.collections.sortedBy' call
        var this_1 = plus(existingArgs, args_0);
        // Inline function 'kotlin.comparisons.compareBy' call
        var tmp_3 = combineAnimationModifiers$lambda(argNames);
        var tmp$ret$25 = new sam$kotlin_Comparator$0_2(tmp_3);
        var combinedArgs = sortedWith(this_1, tmp$ret$25);
        // Inline function 'kotlin.collections.partition' call
        var first = ArrayList$ArrayList_init_$Create$();
        var second = ArrayList$ArrayList_init_$Create$();
        var _iterator__ex2g4s_2 = combinedArgs.i();
        while (_iterator__ex2g4s_2.j()) {
          var element_0 = _iterator__ex2g4s_2.k();
          var tmp_4;
          if (element_0 instanceof Arg$NamedArg) {
            tmp_4 = element_0.qe_1 === 'name';
          } else {
            tmp_4 = false;
          }
          if (tmp_4) {
            first.h(element_0);
          } else {
            second.h(element_0);
          }
        }
        var _destruct__k2r9zo = new Pair(first, second);
        var name = _destruct__k2r9zo.qb();
        var otherArgs = _destruct__k2r9zo.rb();
        var tmp2_safe_receiver_0 = singleOrNull(name);
        var tmp_5;
        if (tmp2_safe_receiver_0 == null) {
          tmp_5 = null;
        } else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.check' call
          if (!(tmp2_safe_receiver_0 instanceof Arg$NamedArg)) {
            throw IllegalStateException$IllegalStateException_init_$Create$_0('Check failed.');
          }
          tmp_5 = new Arg$ExtensionCall(Arg$Property$Companion$instance.le(null, removeSurrounding(tmp2_safe_receiver_0.re_1.toString(), '"')), new Arg$Function('toAnimation', otherArgs));
        }
        var tmp3_elvis_lhs_0 = tmp_5;
        var tmp$ret$16 = tmp3_elvis_lhs_0 == null ? new Arg$Function('Animation.of', combinedArgs) : tmp3_elvis_lhs_0;
        destination_1.h(tmp$ret$16);
      }
       while (!(item_0 === last));
    var animationProperties = destination_1;
    var newProperty = new Arg$Function('animation', animationProperties);
    return plus_1(minus_1(_this__u8e3s4, propertyKeys), to(newProperty.te_1, newProperty));
  }
  function combineTransitionModifiers(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.t1('transitionProperty');
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ue_1;
    var tmp;
    if (tmp1_elvis_lhs == null) {
      var tmp2_safe_receiver = _this__u8e3s4.t1('transition');
      var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.ue_1;
      var tmp_0;
      if (tmp3_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.collections.mapNotNull' call
        // Inline function 'kotlin.collections.mapNotNullTo' call
        var destination = ArrayList$ArrayList_init_$Create$();
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s = tmp3_safe_receiver.i();
        while (_iterator__ex2g4s.j()) {
          var element = _iterator__ex2g4s.k();
          var tmp0_safe_receiver_0 = element instanceof Arg$Function ? element : null;
          var tmp1_safe_receiver = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.ue_1;
          var tmp0_safe_receiver_1 = tmp1_safe_receiver == null ? null : singleOrNull(tmp1_safe_receiver);
          if (tmp0_safe_receiver_1 == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            destination.h(tmp0_safe_receiver_1);
          }
        }
        tmp_0 = destination;
      }
      tmp = tmp_0;
    } else {
      tmp = tmp1_elvis_lhs;
    }
    var tmp4_elvis_lhs = tmp;
    var tmp_1;
    if (tmp4_elvis_lhs == null) {
      return _this__u8e3s4;
    } else {
      tmp_1 = tmp4_elvis_lhs;
    }
    var transitionProperties = tmp_1;
    var propertyKeys = setOf_0(['transitionProperty', 'transitionDuration', 'transitionTimingFunction', 'transitionDelay']);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(propertyKeys, 10));
    var _iterator__ex2g4s_0 = propertyKeys.i();
    while (_iterator__ex2g4s_0.j()) {
      var item = _iterator__ex2g4s_0.k();
      var tmp0_safe_receiver_2 = _this__u8e3s4.t1(item);
      var tmp$ret$9 = tmp0_safe_receiver_2 == null ? null : tmp0_safe_receiver_2.ue_1;
      destination_0.h(tmp$ret$9);
    }
    var propertyValues = destination_0;
    var tmp_2;
    if (transitionProperties.l() > 1) {
      var tmp0 = drop(propertyValues, 1);
      var tmp$ret$10;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp_3;
        if (isInterface(tmp0, Collection)) {
          tmp_3 = tmp0.s();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$10 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s_1 = tmp0.i();
        while (_iterator__ex2g4s_1.j()) {
          var element_0 = _iterator__ex2g4s_1.k();
          if (!(element_0 == null || element_0.l() === 1)) {
            tmp$ret$10 = false;
            break $l$block_0;
          }
        }
        tmp$ret$10 = true;
      }
      tmp_2 = tmp$ret$10;
    } else {
      tmp_2 = false;
    }
    var transitionGroup = tmp_2;
    var tmp_4;
    if (transitionGroup) {
      var tmp_5 = new Arg$Function('setOf', transitionProperties);
      var tmp5_safe_receiver = getOrNull(propertyValues, 1);
      var tmp_6 = tmp5_safe_receiver == null ? null : getOrNull(tmp5_safe_receiver, 0);
      // Inline function 'kotlin.collections.mapNotNull' call
      var tmp0_0 = drop(propertyValues, 2);
      // Inline function 'kotlin.collections.mapNotNullTo' call
      var destination_1 = ArrayList$ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_2 = tmp0_0.i();
      while (_iterator__ex2g4s_2.j()) {
        var element_1 = _iterator__ex2g4s_2.k();
        var tmp0_safe_receiver_3 = element_1 == null ? null : getOrNull(element_1, 0);
        if (tmp0_safe_receiver_3 == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          destination_1.h(tmp0_safe_receiver_3);
        }
      }
      // Inline function 'kotlin.let' call
      var it = transition(Arg$Function$Companion$instance, tmp_5, tmp_6, destination_1);
      tmp_4 = listOf(it);
    } else {
      var otherProperties = filterNotNull_0(drop(propertyValues, 1));
      var tmp_7;
      if (otherProperties.s()) {
        tmp_7 = true;
      } else {
        var tmp$ret$21;
        $l$block_2: {
          // Inline function 'kotlin.collections.any' call
          var tmp_8;
          if (isInterface(otherProperties, Collection)) {
            tmp_8 = otherProperties.s();
          } else {
            tmp_8 = false;
          }
          if (tmp_8) {
            tmp$ret$21 = false;
            break $l$block_2;
          }
          var _iterator__ex2g4s_3 = otherProperties.i();
          while (_iterator__ex2g4s_3.j()) {
            var element_2 = _iterator__ex2g4s_3.k();
            if (!(element_2.l() === transitionProperties.l())) {
              tmp$ret$21 = true;
              break $l$block_2;
            }
          }
          tmp$ret$21 = false;
        }
        tmp_7 = tmp$ret$21;
      }
      if (tmp_7)
        return _this__u8e3s4;
      // Inline function 'kotlin.collections.map' call
      var this_0 = get_indices(transitionProperties);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_2 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var inductionVariable = this_0.lc_1;
      var last = this_0.mc_1;
      if (inductionVariable <= last)
        do {
          var item_0 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var index = item_0;
          var tmp_9 = transitionProperties.m(index);
          var tmp0_safe_receiver_4 = propertyValues.m(1);
          var tmp_10 = tmp0_safe_receiver_4 == null ? null : getOrNull(tmp0_safe_receiver_4, index);
          // Inline function 'kotlin.collections.mapNotNull' call
          var tmp0_1 = drop(propertyValues, 2);
          // Inline function 'kotlin.collections.mapNotNullTo' call
          var destination_3 = ArrayList$ArrayList_init_$Create$();
          // Inline function 'kotlin.collections.forEach' call
          var _iterator__ex2g4s_4 = tmp0_1.i();
          while (_iterator__ex2g4s_4.j()) {
            var element_3 = _iterator__ex2g4s_4.k();
            var tmp0_safe_receiver_5 = element_3 == null ? null : getOrNull(element_3, index);
            if (tmp0_safe_receiver_5 == null)
              null;
            else {
              // Inline function 'kotlin.let' call
              destination_3.h(tmp0_safe_receiver_5);
            }
          }
          var tmp$ret$25 = transition(Arg$Function$Companion$instance, tmp_9, tmp_10, destination_3);
          destination_2.h(tmp$ret$25);
        }
         while (!(item_0 === last));
      tmp_4 = destination_2;
    }
    var combinedProperties = tmp_4;
    return plus_1(minus_1(_this__u8e3s4, propertyKeys), to('transition', new Arg$Function('transition', combinedProperties)));
  }
  function replaceKeysIfEqual(_this__u8e3s4, keysToReplace, newKey) {
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = keysToReplace.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var tmp0_safe_receiver = _this__u8e3s4.t1(element);
      var tmp0_safe_receiver_0 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ue_1;
      if (tmp0_safe_receiver_0 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.h(tmp0_safe_receiver_0);
      }
    }
    var values = destination;
    var tmp;
    if (values.l() === keysToReplace.l() && toSet_0(values).l() === 1) {
      tmp = plus_1(minus_1(_this__u8e3s4, keysToReplace), to(newKey, new Arg$Function(newKey, first_0(values))));
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function combineDirectionalModifiers(_this__u8e3s4, property) {
    var directions = setOf_0(['Top', 'Right', 'Bottom', 'Left']);
    // Inline function 'kotlin.collections.buildMap' call
    // Inline function 'kotlin.collections.buildMapInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = LinkedHashMap$LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = directions.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var tmp0_safe_receiver = _this__u8e3s4.t1(property + element);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.text.lowercase' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp = element.toLowerCase();
        // Inline function 'kotlin.text.lowercase' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$10 = element.toLowerCase();
        this_0.v3(tmp, new Arg$NamedArg(tmp$ret$10, single_0(tmp0_safe_receiver.ue_1)));
      }
    }
    combineDirectionalModifiers$replaceIfEqual(this_0, setOf_0(['left', 'right']), 'leftRight');
    var tmp_0;
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    var key = 'leftRight';
    if ((isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).r1(key)) {
      tmp_0 = true;
    } else {
      var tmp_1;
      // Inline function 'kotlin.collections.contains' call
      // Inline function 'kotlin.collections.containsKey' call
      if (!(isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).r1('left')) {
        // Inline function 'kotlin.collections.contains' call
        // Inline function 'kotlin.collections.containsKey' call
        tmp_1 = !(isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).r1('right');
      } else {
        tmp_1 = false;
      }
      tmp_0 = tmp_1;
    }
    if (tmp_0) {
      combineDirectionalModifiers$replaceIfEqual(this_0, setOf_0(['top', 'bottom']), 'topBottom');
    }
    combineDirectionalModifiers$replaceIfEqual(this_0, setOf_0(['leftRight', 'topBottom']), 'all');
    // Inline function 'kotlin.collections.ifEmpty' call
    var this_1 = this_0.d4();
    var tmp_2;
    if (this_1.s()) {
      return _this__u8e3s4;
    } else {
      tmp_2 = this_1;
    }
    var processedArgs = tmp_2;
    var tmp_3 = processedArgs.t1('top');
    var tmp_4 = processedArgs.t1('topBottom');
    var tmp_5 = processedArgs.t1('leftRight');
    var tmp_6 = processedArgs.t1('right');
    var tmp_7 = processedArgs.t1('bottom');
    var tmp_8 = processedArgs.t1('left');
    var tmp0_safe_receiver_0 = processedArgs.t1('all');
    var finalArgs = listOfNotNull([tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.re_1]);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(directions, 10));
    var _iterator__ex2g4s_0 = directions.i();
    while (_iterator__ex2g4s_0.j()) {
      var item = _iterator__ex2g4s_0.k();
      var tmp$ret$22 = property + item;
      destination.h(tmp$ret$22);
    }
    return plus_1(minus_1(_this__u8e3s4, toSet_0(destination)), to(property, new Arg$Function(property, finalArgs)));
  }
  function sam$kotlin_Comparator$0_1(function_0) {
    this.xf_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_1).ja = function (a, b) {
    return this.xf_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
    return this.ja(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).g2 = function () {
    return this.xf_1;
  };
  protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, Comparator)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.g2(), other.g2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
    return hashCode_0(this.g2());
  };
  function sam$kotlin_Comparator$0_2(function_0) {
    this.yf_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_2).ja = function (a, b) {
    return this.yf_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
    return this.ja(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).g2 = function () {
    return this.yf_1;
  };
  protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, Comparator)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.g2(), other.g2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
    return hashCode_0(this.g2());
  };
  function combineBackgroundPosition$toTwoValue(_this__u8e3s4, direction) {
    return Arg$UnitNum$Companion$getInstance().ie(_this__u8e3s4) == null ? _this__u8e3s4 : direction + ' ' + _this__u8e3s4;
  }
  function combineBackgroundModifiers$getArgName(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    return substringBefore(substringAfter(_this__u8e3s4, 'background'), 'Mode').toLowerCase();
  }
  function combineBackgroundModifiers$lambda($argNames) {
    return function (a, b) {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp = $argNames.p1(substringBefore(a.toString(), ' '));
      var tmp$ret$2 = $argNames.p1(substringBefore(b.toString(), ' '));
      return compareValues(tmp, tmp$ret$2);
    };
  }
  function combineAnimationModifiers$getArgName(_this__u8e3s4) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var this_0 = substringAfter(_this__u8e3s4, 'animation');
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_0) > 0) {
      // Inline function 'kotlin.text.lowercase' call
      var this_1 = charCodeAt(this_0, 0);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$2 = toString(this_1).toLowerCase();
      tmp = toString_1(tmp$ret$2) + substring(this_0, 1);
    } else {
      tmp = this_0;
    }
    return tmp;
  }
  function combineAnimationModifiers$lambda($argNames) {
    return function (a, b) {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp = $argNames.p1(substringBefore(a.toString(), ' '));
      var tmp$ret$2 = $argNames.p1(substringBefore(b.toString(), ' '));
      return compareValues(tmp, tmp$ret$2);
    };
  }
  function combineDirectionalModifiers$replaceIfEqual(_this__u8e3s4, keysToReplace, newKey) {
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = keysToReplace.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var tmp0_safe_receiver = _this__u8e3s4.t1(element);
      var tmp0_safe_receiver_0 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.re_1;
      if (tmp0_safe_receiver_0 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.h(tmp0_safe_receiver_0);
      }
    }
    var values = destination;
    if (values.l() === keysToReplace.l() && toSet_0(values).l() === 1) {
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_0 = keysToReplace.i();
      while (_iterator__ex2g4s_0.j()) {
        var element_0 = _iterator__ex2g4s_0.k();
        _this__u8e3s4.w3(element_0);
      }
      _this__u8e3s4.v3(newKey, new Arg$NamedArg(newKey, first_0(values)));
    }
  }
  function get_GlobalValues() {
    _init_properties_Properties_kt__vmxzf7();
    return GlobalValues;
  }
  var GlobalValues;
  function parseCssProperty(propertyName, value) {
    _init_properties_Properties_kt__vmxzf7();
    if (propertyName === 'transition') {
      // Inline function 'kotlin.collections.map' call
      var this_0 = splitNotInParens(value, Char$__init__impl__fq95zl(44));
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.i();
      while (_iterator__ex2g4s.j()) {
        var item = _iterator__ex2g4s.k();
        // Inline function 'kotlin.collections.mapNotNull' call
        var tmp0 = splitNotInParens(item, Char$__init__impl__fq95zl(32));
        // Inline function 'kotlin.collections.mapNotNullTo' call
        var destination_0 = ArrayList$ArrayList_init_$Create$();
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s_0 = tmp0.i();
        while (_iterator__ex2g4s_0.j()) {
          var element = _iterator__ex2g4s_0.k();
          var tmp;
          var tmp0_0 = listOf_0(['linear', 'cubic', 'ease', 'step']);
          var tmp$ret$8;
          $l$block_0: {
            // Inline function 'kotlin.collections.any' call
            var tmp_0;
            if (isInterface(tmp0_0, Collection)) {
              tmp_0 = tmp0_0.s();
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              tmp$ret$8 = false;
              break $l$block_0;
            }
            var _iterator__ex2g4s_1 = tmp0_0.i();
            while (_iterator__ex2g4s_1.j()) {
              var element_0 = _iterator__ex2g4s_1.k();
              if (startsWith(element, element_0)) {
                tmp$ret$8 = true;
                break $l$block_0;
              }
            }
            tmp$ret$8 = false;
          }
          if (tmp$ret$8) {
            tmp = singleOrNull(parseCssProperty('transitionTimingFunction', element).ue_1);
          } else {
            var tmp0_elvis_lhs = Arg$UnitNum$Companion$getInstance().ie(element);
            tmp = tmp0_elvis_lhs == null ? new Arg$Literal('"' + element + '"') : tmp0_elvis_lhs;
          }
          var tmp0_safe_receiver = tmp;
          if (tmp0_safe_receiver == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            destination_0.h(tmp0_safe_receiver);
          }
        }
        var args = destination_0;
        var tmp$ret$12;
        $l$block_1: {
          // Inline function 'kotlin.collections.indexOfFirst' call
          var index = 0;
          var _iterator__ex2g4s_2 = args.i();
          while (_iterator__ex2g4s_2.j()) {
            var item_0 = _iterator__ex2g4s_2.k();
            if (item_0 instanceof Arg$UnitNum) {
              tmp$ret$12 = index;
              break $l$block_1;
            }
            index = index + 1 | 0;
          }
          tmp$ret$12 = -1;
        }
        var durationIndex = tmp$ret$12;
        var tmp$ret$14;
        $l$block_3: {
          // Inline function 'kotlin.collections.singleOrNull' call
          var single = null;
          var found = false;
          var _iterator__ex2g4s_3 = args.i();
          while (_iterator__ex2g4s_3.j()) {
            var element_1 = _iterator__ex2g4s_3.k();
            if (element_1 instanceof Arg$Literal) {
              if (found) {
                tmp$ret$14 = null;
                break $l$block_3;
              }
              single = element_1;
              found = true;
            }
          }
          if (!found) {
            tmp$ret$14 = null;
            break $l$block_3;
          }
          tmp$ret$14 = single;
        }
        var tmp0_elvis_lhs_0 = tmp$ret$14;
        var tmp_1 = tmp0_elvis_lhs_0 == null ? new Arg$Literal('"all"') : tmp0_elvis_lhs_0;
        var tmp_2 = getOrNull(args, durationIndex);
        var tmp$ret$16;
        $l$block_4: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_4 = args.i();
          while (_iterator__ex2g4s_4.j()) {
            var element_2 = _iterator__ex2g4s_4.k();
            var tmp_3;
            if (!(element_2 instanceof Arg$UnitNum)) {
              tmp_3 = !(element_2 instanceof Arg$Literal);
            } else {
              tmp_3 = false;
            }
            if (tmp_3) {
              tmp$ret$16 = element_2;
              break $l$block_4;
            }
          }
          tmp$ret$16 = null;
        }
        var tmp_4 = tmp$ret$16;
        var tmp0_1 = drop(args, durationIndex + 1 | 0);
        var tmp$ret$18;
        $l$block_5: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_5 = tmp0_1.i();
          while (_iterator__ex2g4s_5.j()) {
            var element_3 = _iterator__ex2g4s_5.k();
            if (element_3 instanceof Arg$UnitNum) {
              tmp$ret$18 = element_3;
              break $l$block_5;
            }
          }
          tmp$ret$18 = null;
        }
        var tmp$ret$2 = transition(Arg$Function$Companion$instance, tmp_1, tmp_2, listOfNotNull([tmp_4, tmp$ret$18]));
        destination.h(tmp$ret$2);
      }
      var transitions = destination;
      return new Arg$Function(propertyName, transitions);
    }
    if (propertyName === 'transform') {
      // Inline function 'kotlin.collections.map' call
      var this_1 = splitNotInParens(value, Char$__init__impl__fq95zl(32));
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var _iterator__ex2g4s_6 = this_1.i();
      while (_iterator__ex2g4s_6.j()) {
        var item_1 = _iterator__ex2g4s_6.k();
        // Inline function 'kotlin.collections.map' call
        var this_2 = splitNotInParens(parenContents(item_1), Char$__init__impl__fq95zl(44));
        // Inline function 'kotlin.collections.mapTo' call
        var destination_2 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
        var _iterator__ex2g4s_7 = this_2.i();
        while (_iterator__ex2g4s_7.j()) {
          var item_2 = _iterator__ex2g4s_7.k();
          var tmp_5;
          if (toDoubleOrNull(item_2) === 0.0 && (startsWith(item_1, 'matrix') || startsWith(item_1, 'scale'))) {
            tmp_5 = new Arg$RawNumber(0);
          } else {
            var zeroUnit = startsWith(item_1, 'rotate') || startsWith(item_1, 'skew') ? 'deg' : 'px';
            var tmp0_elvis_lhs_1 = Arg$UnitNum$Companion$getInstance().he(item_2, zeroUnit);
            var tmp_6;
            if (tmp0_elvis_lhs_1 == null) {
              var tmp1_elvis_lhs = toIntOrNull(item_2);
              tmp_6 = new Arg$RawNumber(tmp1_elvis_lhs == null ? toDouble(item_2) : tmp1_elvis_lhs);
            } else {
              tmp_6 = tmp0_elvis_lhs_1;
            }
            tmp_5 = tmp_6;
          }
          var tmp$ret$25 = tmp_5;
          destination_2.h(tmp$ret$25);
        }
        var args_0 = destination_2;
        var tmp$ret$22 = new Arg$Function(substringBefore_0(item_1, Char$__init__impl__fq95zl(40)), args_0);
        destination_1.h(tmp$ret$22);
      }
      var statements = destination_1;
      return new Arg$Function(propertyName, VOID, statements);
    }
    if (propertyName === 'aspectRatio' && contains_0(value, Char$__init__impl__fq95zl(47))) {
      // Inline function 'kotlin.collections.map' call
      var this_3 = split(value, charArrayOf([Char$__init__impl__fq95zl(47)]));
      // Inline function 'kotlin.collections.mapTo' call
      var destination_3 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
      var _iterator__ex2g4s_8 = this_3.i();
      while (_iterator__ex2g4s_8.j()) {
        var item_3 = _iterator__ex2g4s_8.k();
        var tmp0_elvis_lhs_2 = toIntOrNull(item_3);
        var tmp$ret$28 = new Arg$RawNumber(tmp0_elvis_lhs_2 == null ? toDouble(item_3) : tmp0_elvis_lhs_2);
        destination_3.h(tmp$ret$28);
      }
      return new Arg$Function(propertyName, destination_3);
    }
    if (propertyName === 'fontFamily') {
      // Inline function 'kotlin.collections.map' call
      var this_4 = splitNotInParens(value, Char$__init__impl__fq95zl(44));
      // Inline function 'kotlin.collections.mapTo' call
      var destination_4 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
      var _iterator__ex2g4s_9 = this_4.i();
      while (_iterator__ex2g4s_9.j()) {
        var item_4 = _iterator__ex2g4s_9.k();
        var tmp$ret$31 = Arg$Literal$Companion$instance.vd(item_4);
        destination_4.h(tmp$ret$31);
      }
      return new Arg$Function(propertyName, destination_4);
    }
    if (propertyName === 'background') {
      return new Arg$Function(propertyName, parseBackground(value));
    }
    if (propertyName === 'backgroundPosition' && !get_GlobalValues().t(value)) {
      // Inline function 'kotlin.collections.map' call
      var this_5 = splitNotInParens(value, Char$__init__impl__fq95zl(44));
      // Inline function 'kotlin.collections.mapTo' call
      var destination_5 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
      var _iterator__ex2g4s_10 = this_5.i();
      while (_iterator__ex2g4s_10.j()) {
        var item_5 = _iterator__ex2g4s_10.k();
        var tmp$ret$34 = get_GlobalValues().t(item_5) ? single_0(parseCssProperty(propertyName, item_5).ue_1) : Arg$Function$Function_init_$Create$('BackgroundPosition.of', position(Arg$Function$Companion$instance, item_5));
        destination_5.h(tmp$ret$34);
      }
      var args_1 = destination_5;
      return new Arg$Function(propertyName, args_1);
    }
    if (propertyName === 'backgroundPositionX' || propertyName === 'backgroundPositionY') {
      return Arg$Function$Function_init_$Create$(propertyName, new Arg$Literal(value));
    }
    if (propertyName === 'backgroundSize') {
      // Inline function 'kotlin.collections.map' call
      var this_6 = splitNotInParens(value, Char$__init__impl__fq95zl(44));
      // Inline function 'kotlin.collections.mapTo' call
      var destination_6 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_6, 10));
      var _iterator__ex2g4s_11 = this_6.i();
      while (_iterator__ex2g4s_11.j()) {
        var item_6 = _iterator__ex2g4s_11.k();
        var tmp_7;
        if (get_GlobalValues().t(item_6) || setOf_0(['cover', 'contain']).t(item_6)) {
          tmp_7 = Arg$Property$Companion$instance.le('BackgroundSize', item_6);
        } else {
          // Inline function 'kotlin.collections.map' call
          var this_7 = splitNotInParens(item_6, Char$__init__impl__fq95zl(32));
          // Inline function 'kotlin.collections.mapTo' call
          var destination_7 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_7, 10));
          var _iterator__ex2g4s_12 = this_7.i();
          while (_iterator__ex2g4s_12.j()) {
            var item_7 = _iterator__ex2g4s_12.k();
            var tmp$ret$40 = Arg$UnitNum$Companion$getInstance().ke(item_7);
            destination_7.h(tmp$ret$40);
          }
          tmp_7 = new Arg$Function('BackgroundSize.of', destination_7);
        }
        var tmp$ret$37 = tmp_7;
        destination_6.h(tmp$ret$37);
      }
      var args_2 = destination_6;
      return new Arg$Function(propertyName, args_2);
    }
    if (propertyName === 'backgroundRepeat') {
      // Inline function 'kotlin.collections.map' call
      var this_8 = splitNotInParens(value, Char$__init__impl__fq95zl(44));
      // Inline function 'kotlin.collections.mapTo' call
      var destination_8 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_8, 10));
      var _iterator__ex2g4s_13 = this_8.i();
      while (_iterator__ex2g4s_13.j()) {
        var item_8 = _iterator__ex2g4s_13.k();
        // Inline function 'kotlin.collections.map' call
        var this_9 = splitNotInParens(item_8, Char$__init__impl__fq95zl(32));
        // Inline function 'kotlin.collections.mapTo' call
        var destination_9 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_9, 10));
        var _iterator__ex2g4s_14 = this_9.i();
        while (_iterator__ex2g4s_14.j()) {
          var item_9 = _iterator__ex2g4s_14.k();
          var tmp$ret$46 = Arg$Property$Companion$instance.le(kebabToPascalCase(propertyName), item_9);
          destination_9.h(tmp$ret$46);
        }
        var values = destination_9;
        var tmp0_elvis_lhs_3 = singleOrNull(values);
        var tmp$ret$43 = tmp0_elvis_lhs_3 == null ? new Arg$Function('BackgroundRepeat.of', values) : tmp0_elvis_lhs_3;
        destination_8.h(tmp$ret$43);
      }
      var args_3 = destination_8;
      return new Arg$Function(propertyName, args_3);
    }
    if (propertyName === 'animation') {
      return new Arg$Function(propertyName, parseAnimation(value));
    }
    if (propertyName === 'animationName') {
      return Arg$Function$Function_init_$Create$(propertyName, new Arg$Literal('"' + value + '"'));
    }
    if (propertyName === 'animationIterationCount') {
      var tmp0_elvis_lhs_4 = toIntOrNull(value);
      var num = tmp0_elvis_lhs_4 == null ? toDoubleOrNull(value) : tmp0_elvis_lhs_4;
      var tmp_8;
      if (!(num == null)) {
        tmp_8 = Arg$Function$Function_init_$Create$('AnimationIterationCount.of', new Arg$RawNumber(num));
      } else {
        tmp_8 = Arg$Property$Companion$instance.le('AnimationIterationCount', value);
      }
      var arg = tmp_8;
      return Arg$Function$Function_init_$Create$(propertyName, arg);
    }
    if (!get_GlobalValues().t(value) && !(value === 'none') && setOf_0(['gridAutoRows', 'gridAutoColumns', 'gridTemplateRows', 'gridTemplateColumns']).t(propertyName)) {
      return new Arg$Function(propertyName, VOID, parseGridRowCol(value));
    }
    if (!get_GlobalValues().t(value) && propertyName === 'flexFlow') {
      var subValues = splitNotInParens(value, Char$__init__impl__fq95zl(32));
      var tmp$ret$47;
      $l$block_6: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var index_0 = 0;
        var _iterator__ex2g4s_15 = subValues.i();
        while (_iterator__ex2g4s_15.j()) {
          var item_10 = _iterator__ex2g4s_15.k();
          if (contains(item_10, 'wrap')) {
            tmp$ret$47 = index_0;
            break $l$block_6;
          }
          index_0 = index_0 + 1 | 0;
        }
        tmp$ret$47 = -1;
      }
      var indexOfWrap = tmp$ret$47;
      var tmp_9;
      if (subValues.l() === 2) {
        tmp_9 = new Arg$Function(propertyName, plus(parseCssProperty('flexDirection', subValues.m(1 - indexOfWrap | 0)).ue_1, parseCssProperty('flexWrap', subValues.m(indexOfWrap)).ue_1));
      } else {
        var property = !(indexOfWrap === -1) ? 'flexWrap' : 'flexDirection';
        tmp_9 = new Arg$Function(property, parseCssProperty(property, value).ue_1);
      }
      return tmp_9;
    }
    if (propertyName === 'whiteSpace' && value === 'nowrap') {
      return Arg$Function$Function_init_$Create$(propertyName, new Arg$Property('WhiteSpace', 'NoWrap'));
    }
    // Inline function 'kotlin.collections.map' call
    var this_10 = splitNotBetween(value, setOf(to(new Char(Char$__init__impl__fq95zl(40)), new Char(Char$__init__impl__fq95zl(41)))), setOf_0([new Char(Char$__init__impl__fq95zl(32)), new Char(Char$__init__impl__fq95zl(44)), new Char(Char$__init__impl__fq95zl(47))]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination_10 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_10, 10));
    var _iterator__ex2g4s_16 = this_10.i();
    while (_iterator__ex2g4s_16.j()) {
      var item_11 = _iterator__ex2g4s_16.k();
      var tmp$ret$51;
      $l$block_17: {
        if (get_GlobalValues().t(item_11)) {
          tmp$ret$51 = Arg$Property$Companion$instance.le(classNamesFromProperty(propertyName), item_11);
          break $l$block_17;
        }
        var unit = Arg$UnitNum$Companion$getInstance().ie(item_11);
        if (!(unit == null)) {
          var takeRawZero = setOf_0(['zIndex', 'opacity', 'lineHeight', 'flexGrow', 'flexShrink', 'flex', 'order', 'gridColumnEnd', 'gridColumnStart', 'gridRowEnd', 'gridRowStart']);
          tmp$ret$51 = substringBeforeLast_0(unit.toString(), Char$__init__impl__fq95zl(46)) === '0' && takeRawZero.t(propertyName) ? new Arg$RawNumber(0) : unit;
          break $l$block_17;
        }
        var tmp0_elvis_lhs_5 = toIntOrNull(item_11);
        var rawNum = tmp0_elvis_lhs_5 == null ? toDoubleOrNull(item_11) : tmp0_elvis_lhs_5;
        if (!(rawNum == null)) {
          tmp$ret$51 = new Arg$RawNumber(rawNum);
          break $l$block_17;
        }
        var tmp1_safe_receiver = asColorOrNull(Arg$Companion$instance, item_11);
        if (tmp1_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          tmp$ret$51 = tmp1_safe_receiver;
          break $l$block_17;
        }
        if (startsWith(item_11, 'linear-gradient(')) {
          tmp$ret$51 = linearGradient(Arg$Function$Companion$instance, parenContents(item_11));
          break $l$block_17;
        }
        if (startsWith(item_11, 'radial-gradient(')) {
          tmp$ret$51 = radialGradient(Arg$Function$Companion$instance, parenContents(item_11));
          break $l$block_17;
        }
        if (startsWith(item_11, 'conic-gradient(')) {
          tmp$ret$51 = conicGradient(Arg$Function$Companion$instance, parenContents(item_11));
          break $l$block_17;
        }
        if (startsWith(item_11, 'url(')) {
          var contents = parenContents(item_11);
          tmp$ret$51 = Arg$Function$Function_init_$Create$('url', Arg$Literal$Companion$instance.vd(contents));
          break $l$block_17;
        }
        if (startsWith_0(item_11, Char$__init__impl__fq95zl(34))) {
          tmp$ret$51 = new Arg$Literal(item_11);
          break $l$block_17;
        }
        if (propertyName === 'transitionProperty') {
          tmp$ret$51 = new Arg$Literal('"' + item_11 + '"');
          break $l$block_17;
        }
        var className = classNamesFromProperty(propertyName);
        if (endsWith(item_11, ')')) {
          var tmp_10;
          if (endsWith(propertyName, 'TimingFunction') && startsWith(item_11, 'steps(')) {
            tmp_10 = 'StepPosition';
          } else {
            tmp_10 = propertyName;
          }
          var functionPropertyName = tmp_10;
          var globalFunctions = setOf_0(['blur', 'brightness', 'contrast', 'dropShadow', 'grayscale', 'hueRotate', 'invert', 'saturate', 'sepia']);
          var functionName = kebabToCamelCase(substringBefore(item_11, '('));
          var prefix = globalFunctions.t(functionName) ? '' : className + '.';
          tmp$ret$51 = new Arg$Function(prefix + functionName, parseCssProperty(functionPropertyName, parenContents(item_11)).ue_1);
          break $l$block_17;
        }
        // Inline function 'kotlin.let' call
        var it = Arg$Property$Companion$instance.le(className, item_11);
        var tmp_11;
        if (it.oe_1 === 'Auto' && !(it.ne_1 == null) && takesAutoLength(it.ne_1)) {
          tmp_11 = Arg$UnitNum$Auto$getInstance();
        } else {
          tmp_11 = it;
        }
        tmp$ret$51 = tmp_11;
      }
      destination_10.h(tmp$ret$51);
    }
    // Inline function 'kotlin.let' call
    return new Arg$Function(propertyName, destination_10);
  }
  function takesAutoLength(className) {
    _init_properties_Properties_kt__vmxzf7();
    return startsWith(className, 'Padding') || startsWith(className, 'Margin') || endsWith(className, 'Width') || endsWith(className, 'Height');
  }
  function classNamesFromProperty(propertyName) {
    _init_properties_Properties_kt__vmxzf7();
    switch (propertyName) {
      case 'display':
        var tmp = 'DisplayStyle';
        break;
      case 'overflowY':
      case 'overflowX':
        tmp = 'Overflow';
        break;
      case 'float':
        tmp = 'CSSFloat';
        break;
      case 'gridTemplateRows':
      case 'gridTemplateColumns':
        tmp = 'GridTemplate';
        break;
      case 'gridAutoRows':
      case 'gridAutoColumns':
        tmp = 'GridAuto';
        break;
      case 'border':
      case 'borderStyle':
      case 'borderTop':
      case 'borderBottom':
      case 'borderLeft':
      case 'borderRight':
      case 'borderTopStyle':
      case 'borderBottomStyle':
      case 'borderLeftStyle':
      case 'borderRightStyle':
      case 'outline':
      case 'outlineStyle':
        tmp = 'LineStyle';
        break;
      default:
        // Inline function 'kotlin.text.replaceFirstChar' call

        var tmp_0;
        // Inline function 'kotlin.text.isNotEmpty' call

        if (charSequenceLength(propertyName) > 0) {
          // Inline function 'kotlin.text.uppercase' call
          var this_0 = charCodeAt(propertyName, 0);
          // Inline function 'kotlin.js.asDynamic' call
          // Inline function 'kotlin.js.unsafeCast' call
          var tmp$ret$2 = toString(this_0).toUpperCase();
          tmp_0 = toString_1(tmp$ret$2) + substring(propertyName, 1);
        } else {
          tmp_0 = propertyName;
        }

        tmp = tmp_0;
        break;
    }
    return tmp;
  }
  function parseBackground(value) {
    _init_properties_Properties_kt__vmxzf7();
    // Inline function 'kotlin.collections.map' call
    var this_0 = reversed(splitNotInParens(value, Char$__init__impl__fq95zl(44)));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var tmp$ret$2 = joinToString_0(splitNotInParens(item, Char$__init__impl__fq95zl(47)), ' / ');
      destination.h(tmp$ret$2);
    }
    var backgrounds = destination;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(backgrounds, 10));
    var _iterator__ex2g4s_0 = backgrounds.i();
    while (_iterator__ex2g4s_0.j()) {
      var item_0 = _iterator__ex2g4s_0.k();
      // Inline function 'kotlin.text.toRegex' call
      var this_1 = '(repeat-x|repeat-y|repeat|space|round|no-repeat)\\b';
      var repeatRegex = Regex$Regex_init_$Create$_0(this_1);
      // Inline function 'kotlin.text.toRegex' call
      var this_2 = '(scroll|fixed|local)\\b';
      var attachmentRegex = Regex$Regex_init_$Create$_0(this_2);
      // Inline function 'kotlin.text.toRegex' call
      var this_3 = '(border-box|padding-box|content-box)\\b';
      var boxRegex = Regex$Regex_init_$Create$_0(this_3);
      // Inline function 'kotlin.collections.buildList' call
      // Inline function 'kotlin.collections.buildListInternal' call
      // Inline function 'kotlin.apply' call
      var this_4 = ArrayList$ArrayList_init_$Create$();
      var tmp0 = splitNotInParens(item_0, Char$__init__impl__fq95zl(32));
      var tmp$ret$13;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_1 = tmp0.i();
        while (_iterator__ex2g4s_1.j()) {
          var element = _iterator__ex2g4s_1.k();
          if (startsWith(element, 'url(') || startsWith(element, 'linear-gradient(') || startsWith(element, 'radial-gradient(') || startsWith(element, 'conic-gradient(')) {
            tmp$ret$13 = element;
            break $l$block;
          }
        }
        tmp$ret$13 = null;
      }
      var image = tmp$ret$13;
      if (!(image == null)) {
        // Inline function 'kotlin.let' call
        var it = single_0(parseCssProperty('backgroundImage', image).ue_1);
        var tmp;
        if (it instanceof Arg$Function) {
          tmp = it.te_1 === 'url' ? Arg$Function$Function_init_$Create$('BackgroundImage.of', it) : new Arg$ExtensionCall(it, new Arg$Function('toImage'));
        } else {
          tmp = it;
        }
        var imageArg = tmp;
        this_4.h(new Arg$NamedArg('image', imageArg));
      }
      var tmp0_safe_receiver = repeatRegex.g9(item_0);
      var repeat = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.x();
      if (!(repeat == null)) {
        var repeatArg = single_0(parseCssProperty('backgroundRepeat', repeat).ue_1);
        this_4.h(new Arg$NamedArg('repeat', repeatArg));
      }
      var tmp1_safe_receiver = attachmentRegex.g9(item_0);
      var attachment = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.x();
      if (!(attachment == null)) {
        var attachmentArg = single_0(parseCssProperty('backgroundAttachment', attachment).ue_1);
        this_4.h(new Arg$NamedArg('attachment', attachmentArg));
      }
      var boxMatches = toList_1(boxRegex.i9(item_0));
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!boxMatches.s()) {
        var tmp_0;
        if (boxMatches.l() === 2) {
          tmp_0 = boxMatches;
        } else {
          // Inline function 'kotlin.collections.List' call
          // Inline function 'kotlin.collections.MutableList' call
          var list = ArrayList$ArrayList_init_$Create$_0(2);
          // Inline function 'kotlin.repeat' call
          var inductionVariable = 0;
          if (inductionVariable < 2)
            do {
              var index = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              var tmp$ret$22 = single_0(boxMatches);
              list.h(tmp$ret$22);
            }
             while (inductionVariable < 2);
          tmp_0 = list;
        }
        var _destruct__k2r9zo = tmp_0;
        // Inline function 'kotlin.collections.component1' call
        var origin = _destruct__k2r9zo.m(0);
        // Inline function 'kotlin.collections.component2' call
        var clip = _destruct__k2r9zo.m(1);
        var originArg = single_0(parseCssProperty('backgroundOrigin', origin.x()).ue_1);
        var clipArg = single_0(parseCssProperty('backgroundClip', clip.x()).ue_1);
        this_4.h(new Arg$NamedArg('origin', originArg));
        this_4.h(new Arg$NamedArg('clip', clipArg));
      }
      var tmp_1 = minus(splitNotInParens(item_0, Char$__init__impl__fq95zl(32)), setOfNotNull([image, repeat, attachment]));
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(boxMatches, 10));
      var _iterator__ex2g4s_2 = boxMatches.i();
      while (_iterator__ex2g4s_2.j()) {
        var item_1 = _iterator__ex2g4s_2.k();
        var tmp$ret$27 = item_1.x();
        destination_1.h(tmp$ret$27);
      }
      var otherProps = minus(tmp_1, toSet_0(destination_1));
      var slashIndex = otherProps.p1('/');
      if (!(slashIndex === -1)) {
        // Inline function 'kotlin.collections.firstNotNullOf' call
        var tmp0_0 = until(coerceAtLeast(slashIndex - 4 | 0, 0), slashIndex);
        var tmp$ret$29;
        $l$block_0: {
          // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
          var inductionVariable_0 = tmp0_0.lc_1;
          var last_0 = tmp0_0.mc_1;
          if (inductionVariable_0 <= last_0)
            do {
              var element_0 = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var it_0 = element_0;
              var positionStr = joinToString_0(otherProps.q1(it_0, slashIndex), ' ');
              var result = positionOrNull(Arg$Function$Companion$instance, positionStr);
              if (!(result == null)) {
                tmp$ret$29 = result;
                break $l$block_0;
              }
            }
             while (!(element_0 === last_0));
          tmp$ret$29 = null;
        }
        var tmp0_elvis_lhs = tmp$ret$29;
        var tmp_2;
        if (tmp0_elvis_lhs == null) {
          throw NoSuchElementException$NoSuchElementException_init_$Create$_0('No element of the collection was transformed to a non-null value.');
        } else {
          tmp_2 = tmp0_elvis_lhs;
        }
        var position = tmp_2;
        var tmp_3 = slashIndex + 1 | 0;
        var tmp0_1 = otherProps.l();
        // Inline function 'kotlin.math.min' call
        var b = slashIndex + 3 | 0;
        var tmp$ret$31 = Math.min(tmp0_1, b);
        // Inline function 'kotlin.collections.mapNotNull' call
        var tmp0_2 = otherProps.q1(tmp_3, tmp$ret$31);
        // Inline function 'kotlin.collections.mapNotNullTo' call
        var destination_2 = ArrayList$ArrayList_init_$Create$();
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s_3 = tmp0_2.i();
        while (_iterator__ex2g4s_3.j()) {
          var element_1 = _iterator__ex2g4s_3.k();
          var tmp0_safe_receiver_0 = element_1 === 'auto' ? Arg$UnitNum$Auto$getInstance() : Arg$UnitNum$Companion$getInstance().ie(element_1);
          if (tmp0_safe_receiver_0 == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            destination_2.h(tmp0_safe_receiver_0);
          }
        }
        // Inline function 'kotlin.takeIf' call
        var tmp_4;
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!destination_2.s()) {
          tmp_4 = destination_2;
        } else {
          tmp_4 = null;
        }
        var tmp2_safe_receiver = tmp_4;
        var tmp_5;
        if (tmp2_safe_receiver == null) {
          tmp_5 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_5 = new Arg$Function('BackgroundSize.of', tmp2_safe_receiver);
        }
        var tmp3_elvis_lhs = tmp_5;
        var size = tmp3_elvis_lhs == null ? single_0(parseCssProperty('backgroundSize', otherProps.m(slashIndex + 1 | 0)).ue_1) : tmp3_elvis_lhs;
        this_4.h(new Arg$NamedArg('position', Arg$Function$Function_init_$Create$('BackgroundPosition.of', position)));
        this_4.h(new Arg$NamedArg('size', size));
      } else {
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!otherProps.s()) {
          var tmp0_3 = numberRangeToNumber(0, otherProps.l() - 2 | 0);
          var tmp$ret$45;
          $l$block_1: {
            // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
            var inductionVariable_1 = tmp0_3.lc_1;
            var last_1 = tmp0_3.mc_1;
            if (inductionVariable_1 <= last_1)
              do {
                var element_2 = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                var it_1 = element_2;
                var positionStr_0 = joinToString_0(otherProps.q1(it_1, it_1 + 2 | 0), ' ');
                var result_0 = positionOrNull(Arg$Function$Companion$instance, positionStr_0);
                if (!(result_0 == null)) {
                  tmp$ret$45 = result_0;
                  break $l$block_1;
                }
              }
               while (!(element_2 === last_1));
            tmp$ret$45 = null;
          }
          var tmp4_elvis_lhs = tmp$ret$45;
          var tmp5_elvis_lhs = tmp4_elvis_lhs == null ? positionOrNull(Arg$Function$Companion$instance, first_0(otherProps)) : tmp4_elvis_lhs;
          var position_0 = tmp5_elvis_lhs == null ? positionOrNull(Arg$Function$Companion$instance, last(otherProps)) : tmp5_elvis_lhs;
          if (position_0 == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            this_4.h(new Arg$NamedArg('position', Arg$Function$Function_init_$Create$('BackgroundPosition.of', position_0)));
          }
        }
      }
      var backgroundArgs = this_4.d4();
      var tmp$ret$5 = new Arg$Function('Background.of', backgroundArgs);
      destination_0.h(tmp$ret$5);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_3 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_4 = destination_0.i();
    while (_iterator__ex2g4s_4.j()) {
      var element_3 = _iterator__ex2g4s_4.k();
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!element_3.ue_1.s()) {
        destination_3.h(element_3);
      }
    }
    var backgroundObjects = destination_3;
    var tmp0_4 = splitNotInParens(first_0(backgrounds), Char$__init__impl__fq95zl(32));
    var tmp$ret$53;
    $l$block_2: {
      // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
      var _iterator__ex2g4s_5 = tmp0_4.i();
      while (_iterator__ex2g4s_5.j()) {
        var element_4 = _iterator__ex2g4s_5.k();
        var result_1 = asColorOrNull(Arg$Companion$instance, element_4);
        if (!(result_1 == null)) {
          tmp$ret$53 = result_1;
          break $l$block_2;
        }
      }
      tmp$ret$53 = null;
    }
    var color = tmp$ret$53;
    return plus(listOfNotNull_0(color), backgroundObjects);
  }
  function parseAnimation(value) {
    _init_properties_Properties_kt__vmxzf7();
    var animations = splitNotInParens(value, Char$__init__impl__fq95zl(44));
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(animations, 10));
    var _iterator__ex2g4s = animations.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      // Inline function 'kotlin.text.toRegex' call
      var this_0 = '((ease-in-out|ease-in|ease-out|ease|linear|step-start|step-end)|cubic-bezier\\([^)]*\\)|steps\\([^)]*\\))';
      var timingRegex = Regex$Regex_init_$Create$_0(this_0);
      // Inline function 'kotlin.text.toRegex' call
      var this_1 = '(normal|reverse|alternate|alternate-reverse)\\b';
      var directionRegex = Regex$Regex_init_$Create$_0(this_1);
      // Inline function 'kotlin.text.toRegex' call
      var this_2 = '(none|forwards|backwards|both)\\b';
      var fillModeRegex = Regex$Regex_init_$Create$_0(this_2);
      // Inline function 'kotlin.text.toRegex' call
      var this_3 = '(running|paused)\\b';
      var playStateRegex = Regex$Regex_init_$Create$_0(this_3);
      var parts = splitNotInParens(item, Char$__init__impl__fq95zl(32));
      // Inline function 'kotlin.collections.mapNotNull' call
      // Inline function 'kotlin.collections.mapNotNullTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_0 = parts.i();
      while (_iterator__ex2g4s_0.j()) {
        var element = _iterator__ex2g4s_0.k();
        var tmp0_safe_receiver = Arg$UnitNum$Companion$getInstance().ie(element);
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          destination_0.h(tmp0_safe_receiver);
        }
      }
      var units = destination_0;
      // Inline function 'kotlin.collections.buildList' call
      // Inline function 'kotlin.collections.buildListInternal' call
      // Inline function 'kotlin.apply' call
      var this_4 = ArrayList$ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!units.s()) {
        this_4.h(new Arg$NamedArg('duration', first_0(units)));
      }
      var tmp0_safe_receiver_0 = timingRegex.g9(item);
      var timing = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.x();
      if (!(timing == null)) {
        var repeatArg = single_0(parseCssProperty('animationTimingFunction', timing).ue_1);
        this_4.h(new Arg$NamedArg('timingFunction', repeatArg));
      }
      if (units.l() > 1) {
        this_4.h(new Arg$NamedArg('delay', units.m(1)));
      }
      var tmp$ret$19;
      $l$block: {
        // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
        var _iterator__ex2g4s_1 = parts.i();
        while (_iterator__ex2g4s_1.j()) {
          var element_0 = _iterator__ex2g4s_1.k();
          var tmp0_elvis_lhs = toIntOrNull(element_0);
          var result = tmp0_elvis_lhs == null ? toDoubleOrNull(element_0) : tmp0_elvis_lhs;
          if (!(result == null)) {
            tmp$ret$19 = result;
            break $l$block;
          }
        }
        tmp$ret$19 = null;
      }
      var tmp1_elvis_lhs = tmp$ret$19;
      var tmp;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlin.takeIf' call
        var this_5 = 'infinite';
        var tmp_0;
        if (parts.t(this_5)) {
          tmp_0 = this_5;
        } else {
          tmp_0 = null;
        }
        tmp = tmp_0;
      } else {
        tmp = tmp1_elvis_lhs;
      }
      var iterationCount = tmp;
      if (!(iterationCount == null)) {
        var iterationCountArg = single_0(parseCssProperty('animationIterationCount', toString_1(iterationCount)).ue_1);
        this_4.h(new Arg$NamedArg('iterationCount', iterationCountArg));
      }
      var tmp2_safe_receiver = directionRegex.g9(item);
      var direction = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.x();
      if (!(direction == null)) {
        var directionArg = single_0(parseCssProperty('animationDirection', direction).ue_1);
        this_4.h(new Arg$NamedArg('direction', directionArg));
      }
      var tmp3_safe_receiver = fillModeRegex.g9(item);
      var fillMode = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.x();
      if (!(fillMode == null)) {
        var fillModeArg = single_0(parseCssProperty('animationFillMode', fillMode).ue_1);
        this_4.h(new Arg$NamedArg('fillMode', fillModeArg));
      }
      var tmp4_safe_receiver = playStateRegex.g9(item);
      var playState = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.x();
      if (!(playState == null)) {
        var playStateArg = single_0(parseCssProperty('animationPlayState', playState).ue_1);
        this_4.h(new Arg$NamedArg('playState', playStateArg));
      }
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination_1 = ArrayList$ArrayList_init_$Create$();
      var _iterator__ex2g4s_2 = parts.i();
      while (_iterator__ex2g4s_2.j()) {
        var element_1 = _iterator__ex2g4s_2.k();
        if (Arg$UnitNum$Companion$getInstance().ie(element_1) == null) {
          destination_1.h(element_1);
        }
      }
      var otherProps = minus(destination_1, setOfNotNull([timing, toString_0(iterationCount), direction, fillMode, playState]));
      var tmp$ret$26;
      $l$block_0: {
        // Inline function 'kotlin.collections.lastOrNull' call
        var iterator = otherProps.q(otherProps.l());
        while (iterator.f3()) {
          var element_2 = iterator.g3();
          // Inline function 'kotlin.text.isNotBlank' call
          if (!isBlank(element_2)) {
            tmp$ret$26 = element_2;
            break $l$block_0;
          }
        }
        tmp$ret$26 = null;
      }
      var name = tmp$ret$26;
      if (!(name == null)) {
        this_4.l3(0, new Arg$NamedArg('name', single_0(parseCssProperty('animationName', name).ue_1)));
      }
      var animationArgs = this_4.d4();
      var tmp$ret$2 = new Arg$Function('Animation.of', animationArgs);
      destination.h(tmp$ret$2);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_3 = destination.i();
    while (_iterator__ex2g4s_3.j()) {
      var element_3 = _iterator__ex2g4s_3.k();
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!element_3.ue_1.s()) {
        destination_2.h(element_3);
      }
    }
    var animationObjects = destination_2;
    return animationObjects;
  }
  function parseGridRowCol(value) {
    _init_properties_Properties_kt__vmxzf7();
    // Inline function 'kotlin.collections.map' call
    var this_0 = splitNotBetween(value, setOf_0([to(new Char(Char$__init__impl__fq95zl(40)), new Char(Char$__init__impl__fq95zl(41))), to(new Char(Char$__init__impl__fq95zl(91)), new Char(Char$__init__impl__fq95zl(93)))]), setOf(new Char(Char$__init__impl__fq95zl(32))));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var tmp;
      if (startsWith(item, '[')) {
        // Inline function 'kotlin.collections.map' call
        var this_1 = splitNotInParens(dropLast_0(drop_0(item, 1), 1), Char$__init__impl__fq95zl(32));
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
        var _iterator__ex2g4s_0 = this_1.i();
        while (_iterator__ex2g4s_0.j()) {
          var item_0 = _iterator__ex2g4s_0.k();
          var tmp$ret$5 = Arg$Literal$Companion$instance.vd(item_0);
          destination_0.h(tmp$ret$5);
        }
        tmp = new Arg$Function('lineNames', destination_0);
      } else if (startsWith(item, 'minmax') || startsWith(item, 'fit-content')) {
        var tmp_0 = kebabToCamelCase(substringBefore(item, '('));
        // Inline function 'kotlin.collections.map' call
        var this_2 = splitNotInParens(parenContents(item), Char$__init__impl__fq95zl(44));
        // Inline function 'kotlin.collections.mapTo' call
        var destination_1 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
        var _iterator__ex2g4s_1 = this_2.i();
        while (_iterator__ex2g4s_1.j()) {
          var item_1 = _iterator__ex2g4s_1.k();
          var tmp_1 = Arg$UnitNum$Companion$getInstance();
          // Inline function 'kotlin.text.trim' call
          var tmp$ret$9 = toString_1(trim(isCharSequence(item_1) ? item_1 : THROW_CCE()));
          var tmp0_elvis_lhs = tmp_1.ie(tmp$ret$9);
          var tmp_2;
          if (tmp0_elvis_lhs == null) {
            // Inline function 'kotlin.text.trim' call
            var tmp$ret$10 = toString_1(trim(isCharSequence(item_1) ? item_1 : THROW_CCE()));
            tmp_2 = new Arg$Property(null, kebabToCamelCase(tmp$ret$10));
          } else {
            tmp_2 = tmp0_elvis_lhs;
          }
          var tmp$ret$8 = tmp_2;
          destination_1.h(tmp$ret$8);
        }
        tmp = new Arg$Function(tmp_0, destination_1);
      } else if (startsWith(item, 'repeat')) {
        var repeatArgs = splitNotInParens(parenContents(item), Char$__init__impl__fq95zl(44));
        var tmp0_safe_receiver = toIntOrNull(repeatArgs.m(0));
        var tmp_3;
        if (tmp0_safe_receiver == null) {
          tmp_3 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_3 = new Arg$RawNumber(tmp0_safe_receiver);
        }
        var tmp1_elvis_lhs = tmp_3;
        var repeatCount = tmp1_elvis_lhs == null ? new Arg$Property(null, kebabToCamelCase(repeatArgs.m(0))) : tmp1_elvis_lhs;
        tmp = new Arg$Function('repeat', listOf(repeatCount), parseGridRowCol(repeatArgs.m(1)));
      } else {
        var tmp2_elvis_lhs = Arg$UnitNum$Companion$getInstance().ie(item);
        tmp = Arg$Function$Function_init_$Create$('size', tmp2_elvis_lhs == null ? new Arg$Property(null, kebabToCamelCase(item)) : tmp2_elvis_lhs);
      }
      var tmp$ret$2 = tmp;
      destination.h(tmp$ret$2);
    }
    return destination;
  }
  var properties_initialized_Properties_kt_ms4c8b;
  function _init_properties_Properties_kt__vmxzf7() {
    var state = properties_initialized_Properties_kt_ms4c8b;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Properties_kt_ms4c8b = 0;
    try {
      GlobalValues = setOf_0(['initial', 'inherit', 'unset', 'revert']);
    } catch ($p) {
      var reason = $p;
      properties_initialized_Properties_kt_ms4c8b = 2;
      staticInitializationFailure(reason);
    }
  }
  function kebabToPascalCase(str) {
    var tmp = split(str, charArrayOf([Char$__init__impl__fq95zl(45)]));
    return joinToString_0(tmp, '', VOID, VOID, VOID, VOID, kebabToPascalCase$lambda);
  }
  function kebabToCamelCase(str) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var this_0 = kebabToPascalCase(str);
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_0) > 0) {
      // Inline function 'kotlin.text.lowercase' call
      var this_1 = charCodeAt(this_0, 0);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$2 = toString(this_1).toLowerCase();
      tmp = toString_1(tmp$ret$2) + substring(this_0, 1);
    } else {
      tmp = this_0;
    }
    return tmp;
  }
  function parenContents(str) {
    // Inline function 'kotlin.text.trim' call
    var this_0 = substringBeforeLast_0(substringAfter_0(str, Char$__init__impl__fq95zl(40)), Char$__init__impl__fq95zl(41));
    return toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
  }
  function splitNotBetween(_this__u8e3s4, groups, splitOn) {
    return splitNotBetween_0(_this__u8e3s4, groups, splitOn, new ParseState());
  }
  function ParseState(quotesCount, groupCounts, buffer, result) {
    quotesCount = quotesCount === VOID ? 0 : quotesCount;
    groupCounts = groupCounts === VOID ? emptyMap() : groupCounts;
    buffer = buffer === VOID ? '' : buffer;
    result = result === VOID ? emptyList() : result;
    this.zf_1 = quotesCount;
    this.ag_1 = groupCounts;
    this.bg_1 = buffer;
    this.cg_1 = result;
  }
  protoOf(ParseState).dg = function (quotesCount, groupCounts, buffer, result) {
    return new ParseState(quotesCount, groupCounts, buffer, result);
  };
  protoOf(ParseState).eg = function (quotesCount, groupCounts, buffer, result, $super) {
    quotesCount = quotesCount === VOID ? this.zf_1 : quotesCount;
    groupCounts = groupCounts === VOID ? this.ag_1 : groupCounts;
    buffer = buffer === VOID ? this.bg_1 : buffer;
    result = result === VOID ? this.cg_1 : result;
    return $super === VOID ? this.dg(quotesCount, groupCounts, buffer, result) : $super.dg.call(this, quotesCount, groupCounts, buffer, result);
  };
  protoOf(ParseState).toString = function () {
    return 'ParseState(' + 'quotesCount=' + this.zf_1 + ', ' + 'groupCounts=' + toString_1(this.ag_1) + ', ' + 'buffer=' + this.bg_1 + ', ' + 'result=' + toString_1(this.cg_1) + ')';
  };
  protoOf(ParseState).hashCode = function () {
    var result = this.zf_1;
    result = imul(result, 31) + hashCode_0(this.ag_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.bg_1) | 0;
    result = imul(result, 31) + hashCode_0(this.cg_1) | 0;
    return result;
  };
  protoOf(ParseState).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ParseState))
      return false;
    if (!(this.zf_1 === other.zf_1))
      return false;
    if (!equals(this.ag_1, other.ag_1))
      return false;
    if (!(this.bg_1 === other.bg_1))
      return false;
    if (!equals(this.cg_1, other.cg_1))
      return false;
    return true;
  };
  function splitNotBetween_0(_this__u8e3s4, groups, splitOn, state) {
    var $this = _this__u8e3s4;
    var groups_0 = groups;
    var splitOn_0 = splitOn;
    var state_0 = state;
    $l$1: do {
      $l$0: do {
        // Inline function 'kotlin.text.isEmpty' call
        var this_0 = $this;
        if (charSequenceLength(this_0) === 0) {
          // Inline function 'kotlin.collections.filter' call
          var tmp0 = plus_0(state_0.cg_1, state_0.bg_1);
          // Inline function 'kotlin.collections.filterTo' call
          var destination = ArrayList$ArrayList_init_$Create$();
          var _iterator__ex2g4s = tmp0.i();
          while (_iterator__ex2g4s.j()) {
            var element = _iterator__ex2g4s.k();
            // Inline function 'kotlin.text.isNotBlank' call
            if (!isBlank(element)) {
              destination.h(element);
            }
          }
          return destination;
        }
        var ch = first_1($this);
        var tmp;
        // Inline function 'kotlin.collections.flatMap' call
        var tmp0_0 = groups_0;
        // Inline function 'kotlin.collections.flatMapTo' call
        var destination_0 = ArrayList$ArrayList_init_$Create$();
        var _iterator__ex2g4s_0 = tmp0_0.i();
        while (_iterator__ex2g4s_0.j()) {
          var element_0 = _iterator__ex2g4s_0.k();
          var list = listOf_0([element_0.lb_1, element_0.mb_1]);
          addAll(destination_0, list);
        }
        if (destination_0.t(new Char(ch))) {
          var tmp0_1 = groups_0;
          var tmp$ret$8;
          $l$block: {
            // Inline function 'kotlin.collections.first' call
            var _iterator__ex2g4s_1 = tmp0_1.i();
            while (_iterator__ex2g4s_1.j()) {
              var element_1 = _iterator__ex2g4s_1.k();
              if (equals(new Char(ch), element_1.lb_1) || equals(new Char(ch), element_1.mb_1)) {
                tmp$ret$8 = element_1;
                break $l$block;
              }
            }
            throw NoSuchElementException$NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
          }
          var openChar = tmp$ret$8.lb_1.c1_1;
          var isGroupStart = openChar === ch;
          var tmp0_elvis_lhs = state_0.ag_1.t1(new Char(openChar));
          var newGroupCount = (tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs) + (isGroupStart ? 1 : -1) | 0;
          var restartBuffer = isGroupStart && newGroupCount === 1 && splitOn_0.t(new Char(ch));
          var tmp1_buffer = restartBuffer ? '' : state_0.bg_1 + toString(ch);
          var tmp2_groupCounts = plus_1(state_0.ag_1, to(new Char(openChar), newGroupCount));
          var tmp3_result = restartBuffer ? plus_0(state_0.cg_1, state_0.bg_1) : state_0.cg_1;
          tmp = state_0.eg(VOID, tmp2_groupCounts, tmp1_buffer, tmp3_result);
        } else {
          if (ch === Char$__init__impl__fq95zl(34)) {
            var tmp4_buffer = state_0.bg_1 + toString(ch);
            var tmp5_quotesCount = state_0.zf_1 + 1 | 0;
            tmp = state_0.eg(tmp5_quotesCount, VOID, tmp4_buffer);
          } else {
            if (splitOn_0.t(new Char(ch))) {
              var tmp_0;
              var tmp_1;
              var tmp0_2 = state_0.ag_1.v1();
              var tmp$ret$10;
              $l$block_1: {
                // Inline function 'kotlin.collections.any' call
                var tmp_2;
                if (isInterface(tmp0_2, Collection)) {
                  tmp_2 = tmp0_2.s();
                } else {
                  tmp_2 = false;
                }
                if (tmp_2) {
                  tmp$ret$10 = false;
                  break $l$block_1;
                }
                var _iterator__ex2g4s_2 = tmp0_2.i();
                while (_iterator__ex2g4s_2.j()) {
                  var element_2 = _iterator__ex2g4s_2.k();
                  if (element_2 > 0) {
                    tmp$ret$10 = true;
                    break $l$block_1;
                  }
                }
                tmp$ret$10 = false;
              }
              if (tmp$ret$10) {
                tmp_1 = true;
              } else {
                tmp_1 = (state_0.zf_1 % 2 | 0) === 1;
              }
              if (tmp_1) {
                tmp_0 = state_0.eg(VOID, VOID, state_0.bg_1 + toString(ch));
              } else {
                tmp_0 = state_0.eg(VOID, VOID, '', plus_0(state_0.cg_1, state_0.bg_1));
              }
              tmp = tmp_0;
            } else {
              tmp = state_0.eg(VOID, VOID, state_0.bg_1 + toString(ch));
            }
          }
        }
        var nextState = tmp;
        var tmp0_3 = drop_0($this, 1);
        var tmp1 = groups_0;
        var tmp2 = splitOn_0;
        $this = tmp0_3;
        groups_0 = tmp1;
        splitOn_0 = tmp2;
        state_0 = nextState;
        continue $l$0;
      }
       while (false);
    }
     while (true);
  }
  function splitNotInParens(_this__u8e3s4, split) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = splitNotBetween(_this__u8e3s4, setOf(to(new Char(Char$__init__impl__fq95zl(40)), new Char(Char$__init__impl__fq95zl(41)))), setOf(new Char(split)));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      // Inline function 'kotlin.text.trim' call
      var tmp$ret$2 = toString_1(trim(isCharSequence(item) ? item : THROW_CCE()));
      destination.h(tmp$ret$2);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = destination.i();
    while (_iterator__ex2g4s_0.j()) {
      var element = _iterator__ex2g4s_0.k();
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(element) > 0) {
        destination_0.h(element);
      }
    }
    return destination_0;
  }
  function kebabToPascalCase$lambda(part) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(part) > 0) {
      var it = charCodeAt(part, 0);
      var tmp$ret$2 = titlecase(it);
      tmp = toString_1(tmp$ret$2) + substring(part, 1);
    } else {
      tmp = part;
    }
    return tmp;
  }
  function StyleModifier$Composite$StyleModifier$Composite$_init_$lambda_bdn0nb(it) {
    return '\n\t.then(' + it.toString() + ')';
  }
  function StyleModifier$Composite$StyleModifier$Composite$_init_$lambda_bdn0nb_0(it) {
    return '\n' + substringAfter(it.toString(), '\n');
  }
  function StyleModifier$Normal(value) {
    StyleModifier.call(this, value);
  }
  function StyleModifier$Inline(parsedModifier) {
    StyleModifier$Normal.call(this, parsedModifier.toString());
    this.gg_1 = parsedModifier;
  }
  function StyleModifier$Global(key, modifier) {
    StyleModifier$Normal.call(this, key);
    this.rf_1 = modifier;
  }
  function StyleModifier$Local(key, modifier) {
    StyleModifier$Normal.call(this, key);
    this.wf_1 = modifier;
  }
  function StyleModifier$Composite(modifiers) {
    // Inline function 'kotlin.run' call
    // Inline function 'kotlin.collections.partition' call
    var first = ArrayList$ArrayList_init_$Create$();
    var second = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = modifiers.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      if (element instanceof StyleModifier$Inline) {
        first.h(element);
      } else {
        second.h(element);
      }
    }
    var _destruct__k2r9zo = new Pair(first, second);
    var inlineModifiers = _destruct__k2r9zo.qb();
    var sharedModifiers = _destruct__k2r9zo.rb();
    var tmp0_safe_receiver = firstOrNull(sharedModifiers);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp_0 = tmp0_safe_receiver.toString();
      var tmp_1 = drop(sharedModifiers, 1);
      tmp = tmp_0 + joinToString_0(tmp_1, '', VOID, VOID, VOID, VOID, StyleModifier$Composite$StyleModifier$Composite$_init_$lambda_bdn0nb);
    }
    var tmp1_elvis_lhs = tmp;
    var start = tmp1_elvis_lhs == null ? 'Modifier' : tmp1_elvis_lhs;
    var end = joinToString_0(inlineModifiers, '', VOID, VOID, VOID, VOID, StyleModifier$Composite$StyleModifier$Composite$_init_$lambda_bdn0nb_0);
    var tmp$ret$0 = start + end;
    StyleModifier.call(this, tmp$ret$0);
    this.pf_1 = modifiers;
  }
  function StyleModifier$StyleModifier$asCodeBlocks$lambda($indents) {
    return function (it) {
      return '\n\t' + $indents + '.then(' + it.toString() + ')';
    };
  }
  function StyleModifier(value) {
    this.gf_1 = value;
  }
  protoOf(StyleModifier).toString = function () {
    return this.gf_1;
  };
  protoOf(StyleModifier).hf = function (other) {
    var tmp;
    if (this instanceof StyleModifier$Composite) {
      tmp = new StyleModifier$Composite(plus_0(this.pf_1, other));
    } else {
      if (this instanceof StyleModifier$Normal) {
        tmp = new StyleModifier$Composite(listOf_0([this, other]));
      } else {
        throwNoWhenBranchMatchedException(this);
      }
    }
    return tmp;
  };
  protoOf(StyleModifier).we = function (indentLevel) {
    var indents = repeat('\t', indentLevel);
    var tmp;
    var tmp_0;
    if (this instanceof StyleModifier$Global) {
      tmp_0 = true;
    } else {
      tmp_0 = this instanceof StyleModifier$Local;
    }
    if (tmp_0) {
      tmp = listOf(new CodeBlock(indents + this.gf_1, CodeElement$Plain$getInstance()));
    } else {
      if (this instanceof StyleModifier$Inline) {
        tmp = this.gg_1.we(indentLevel);
      } else {
        if (this instanceof StyleModifier$Composite) {
          // Inline function 'kotlin.collections.partition' call
          var this_0 = this.pf_1;
          var first = ArrayList$ArrayList_init_$Create$();
          var second = ArrayList$ArrayList_init_$Create$();
          var _iterator__ex2g4s = this_0.i();
          while (_iterator__ex2g4s.j()) {
            var element = _iterator__ex2g4s.k();
            if (element instanceof StyleModifier$Inline) {
              first.h(element);
            } else {
              second.h(element);
            }
          }
          var _destruct__k2r9zo = new Pair(first, second);
          var inlineModifiers = _destruct__k2r9zo.qb();
          var sharedModifiers = _destruct__k2r9zo.rb();
          var tmp1_safe_receiver = firstOrNull(sharedModifiers);
          var tmp_1;
          if (tmp1_safe_receiver == null) {
            tmp_1 = null;
          } else {
            // Inline function 'kotlin.let' call
            var tmp_2 = indents + tmp1_safe_receiver.toString();
            var tmp_3 = drop(sharedModifiers, 1);
            tmp_1 = tmp_2 + joinToString_0(tmp_3, '', VOID, VOID, VOID, VOID, StyleModifier$StyleModifier$asCodeBlocks$lambda(indents));
          }
          var tmp2_elvis_lhs = tmp_1;
          var start = tmp2_elvis_lhs == null ? indents + 'Modifier' : tmp2_elvis_lhs;
          // Inline function 'kotlin.collections.flatMap' call
          // Inline function 'kotlin.collections.flatMapTo' call
          var destination = ArrayList$ArrayList_init_$Create$();
          var _iterator__ex2g4s_0 = inlineModifiers.i();
          while (_iterator__ex2g4s_0.j()) {
            var element_0 = _iterator__ex2g4s_0.k();
            // Inline function 'kotlin.let' call
            var it = element_0.we(indentLevel);
            var tmp_4;
            if (element_0 instanceof StyleModifier$Inline) {
              tmp_4 = drop(it, 1);
            } else {
              tmp_4 = it;
            }
            var list = tmp_4;
            addAll(destination, list);
          }
          var end = destination;
          tmp = plus(listOf(new CodeBlock(start, CodeElement$Plain$getInstance())), end);
        } else {
          throwNoWhenBranchMatchedException(this);
        }
      }
    }
    return tmp;
  };
  function get_colors() {
    _init_properties_Colors_kt__dgoqts();
    return colors;
  }
  var colors;
  var properties_initialized_Colors_kt_23tfjm;
  function _init_properties_Colors_kt__dgoqts() {
    var state = properties_initialized_Colors_kt_23tfjm;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Colors_kt_23tfjm = 0;
    try {
      colors = listOf_0(['Transparent', 'AliceBlue', 'AntiqueWhite', 'Aqua', 'Aquamarine', 'Azure', 'Beige', 'Bisque', 'Black', 'BlanchedAlmond', 'Blue', 'BlueViolet', 'Brown', 'BurlyWood', 'CadetBlue', 'Chartreuse', 'Chocolate', 'Coral', 'CornflowerBlue', 'Cornsilk', 'Crimson', 'Cyan', 'DarkBlue', 'DarkCyan', 'DarkGoldenRod', 'DarkGray', 'DarkGrey', 'DarkGreen', 'DarkKhaki', 'DarkMagenta', 'DarkOliveGreen', 'DarkOrange', 'DarkOrchid', 'DarkRed', 'DarkSalmon', 'DarkSeaGreen', 'DarkSlateBlue', 'DarkSlateGray', 'DarkSlateGrey', 'DarkTurquoise', 'DarkViolet', 'DeepPink', 'DeepSkyBlue', 'DimGray', 'DimGrey', 'DodgerBlue', 'FireBrick', 'FloralWhite', 'ForestGreen', 'Fuchsia', 'Gainsboro', 'GhostWhite', 'Gold', 'GoldenRod', 'Gray', 'Grey', 'Green', 'GreenYellow', 'HoneyDew', 'HotPink', 'IndianRed', 'Indigo', 'Ivory', 'Khaki', 'Lavender', 'LavenderBlush', 'LawnGreen', 'LemonChiffon', 'LightBlue', 'LightCoral', 'LightCyan', 'LightGoldenRodYellow', 'LightGray', 'LightGrey', 'LightGreen', 'LightPink', 'LightSalmon', 'LightSeaGreen', 'LightSkyBlue', 'LightSlateGray', 'LightSlateGrey', 'LightSteelBlue', 'LightYellow', 'Lime', 'LimeGreen', 'Linen', 'Magenta', 'Maroon', 'MediumAquaMarine', 'MediumBlue', 'MediumOrchid', 'MediumPurple', 'MediumSeaGreen', 'MediumSlateBlue', 'MediumSpringGreen', 'MediumTurquoise', 'MediumVioletRed', 'MidnightBlue', 'MintCream', 'MistyRose', 'Moccasin', 'NavajoWhite', 'Navy', 'OldLace', 'Olive', 'OliveDrab', 'Orange', 'OrangeRed', 'Orchid', 'PaleGoldenRod', 'PaleGreen', 'PaleTurquoise', 'PaleVioletRed', 'PapayaWhip', 'PeachPuff', 'Peru', 'Pink', 'Plum', 'PowderBlue', 'Purple', 'RebeccaPurple', 'Red', 'RosyBrown', 'RoyalBlue', 'SaddleBrown', 'Salmon', 'SandyBrown', 'SeaGreen', 'SeaShell', 'Sienna', 'Silver', 'SkyBlue', 'SlateBlue', 'SlateGray', 'SlateGrey', 'Snow', 'SpringGreen', 'SteelBlue', 'Tan', 'Teal', 'Thistle', 'Tomato', 'Turquoise', 'Violet', 'Wheat', 'White', 'WhiteSmoke', 'Yellow', 'YellowGreen']);
    } catch ($p) {
      var reason = $p;
      properties_initialized_Colors_kt_23tfjm = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_cssRules() {
    _init_properties_CssRules_kt__zelvzg();
    return cssRules;
  }
  var cssRules;
  var properties_initialized_CssRules_kt_dvik5m;
  function _init_properties_CssRules_kt__zelvzg() {
    var state = properties_initialized_CssRules_kt_dvik5m;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CssRules_kt_dvik5m = 0;
    try {
      cssRules = mapOf_0([to(':any-link', 'anyLink'), to(':link', 'link'), to(':target', 'target'), to(':visited', 'visited'), to(':hover', 'hover'), to(':active', 'active'), to(':focus', 'focus'), to(':focus-visible', 'focusVisible'), to(':focus-within', 'focusWithin'), to(':autofill', 'autofill'), to(':enabled', 'enabled'), to(':disabled', 'disabled'), to(':read-only', 'readOnly'), to(':read-write', 'readWrite'), to(':placeholder-shown', 'placeholderShown'), to(':default', 'default'), to(':checked', 'checked'), to(':indeterminate', 'indeterminate'), to(':valid', 'valid'), to(':invalid', 'invalid'), to(':in-range', 'inRange'), to(':out-of-range', 'outOfRange'), to(':required', 'required'), to(':optional', 'optional'), to(':user-valid', 'userValid'), to(':user-invalid', 'userInvalid'), to(':root', 'root'), to(':empty', 'empty'), to(':first-child', 'firstChild'), to(':last-child', 'lastChild'), to(':only-child', 'onlyChild'), to(':first-of-type', 'firstOfType'), to(':last-of-type', 'lastOfType'), to(':only-of-type', 'onlyOfType'), to('::before', 'before'), to(':before', 'before'), to('::after', 'after'), to(':after', 'after'), to('::selection', 'selection'), to(':selection', 'selection'), to('::first-letter', 'firstLetter'), to(':first-letter', 'firstLetter'), to('::first-line', 'firstLine'), to(':first-line', 'firstLine'), to('::placeholder', 'placeholder'), to(':placeholder', 'placeholder')]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_CssRules_kt_dvik5m = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_shorthandProperties() {
    _init_properties_ShorthandProperties_kt__hqsu6k();
    return shorthandProperties;
  }
  var shorthandProperties;
  function ShorthandProperty(property, subProperties) {
    this.hg_1 = property;
    this.ig_1 = subProperties;
  }
  function intoShorthandLambdaProperty(_this__u8e3s4) {
    _init_properties_ShorthandProperties_kt__hqsu6k();
    var tmp0_safe_receiver = get_shorthandProperties().t1(_this__u8e3s4.te_1);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp_0 = substringBefore(_this__u8e3s4.te_1, tmp0_safe_receiver);
      // Inline function 'kotlin.text.replaceFirstChar' call
      var tmp_1;
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(tmp0_safe_receiver) > 0) {
        // Inline function 'kotlin.text.lowercase' call
        var this_0 = charCodeAt(tmp0_safe_receiver, 0);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        var tmp$ret$4 = toString(this_0).toLowerCase();
        tmp_1 = toString_1(tmp$ret$4) + substring(tmp0_safe_receiver, 1);
      } else {
        tmp_1 = tmp0_safe_receiver;
      }
      var tmp$ret$2 = tmp_1;
      tmp = new Arg$Function(tmp_0, VOID, listOf(new Arg$Function(tmp$ret$2, _this__u8e3s4.ue_1, _this__u8e3s4.ve_1)));
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
  }
  var properties_initialized_ShorthandProperties_kt_e0cic2;
  function _init_properties_ShorthandProperties_kt__hqsu6k() {
    var state = properties_initialized_ShorthandProperties_kt_e0cic2;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ShorthandProperties_kt_e0cic2 = 0;
    try {
      // Inline function 'kotlin.collections.flatMap' call
      var tmp0 = listOf_0([new ShorthandProperty('border', listOf_0(['Width', 'Style', 'Color'])), new ShorthandProperty('borderTop', listOf_0(['Width', 'Style', 'Color'])), new ShorthandProperty('borderBottom', listOf_0(['Width', 'Style', 'Color'])), new ShorthandProperty('borderRight', listOf_0(['Width', 'Style', 'Color'])), new ShorthandProperty('borderLeft', listOf_0(['Width', 'Style', 'Color'])), new ShorthandProperty('overflow', listOf_0(['X', 'Y'])), new ShorthandProperty('outline', listOf_0(['Width', 'Style', 'Color'])), new ShorthandProperty('paddingInline', listOf_0(['Start', 'End'])), new ShorthandProperty('paddingBlock', listOf_0(['Start', 'End'])), new ShorthandProperty('font', listOf_0(['Alternates', 'Caps', 'EastAsian', 'Emoji', 'Ligatures', 'Numeric', 'Settings']))]);
      // Inline function 'kotlin.collections.flatMapTo' call
      var destination = ArrayList$ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        // Inline function 'kotlin.collections.map' call
        var this_0 = element.ig_1;
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
        var _iterator__ex2g4s_0 = this_0.i();
        while (_iterator__ex2g4s_0.j()) {
          var item = _iterator__ex2g4s_0.k();
          var tmp$ret$5 = to(element.hg_1 + item, item);
          destination_0.h(tmp$ret$5);
        }
        var list = destination_0;
        addAll(destination, list);
      }
      shorthandProperties = toMap(destination);
    } catch ($p) {
      var reason = $p;
      properties_initialized_ShorthandProperties_kt_e0cic2 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_units() {
    _init_properties_Units_kt__o9y3ct();
    return units;
  }
  var units;
  var properties_initialized_Units_kt_gymxhd;
  function _init_properties_Units_kt__o9y3ct() {
    var state = properties_initialized_Units_kt_gymxhd;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Units_kt_gymxhd = 0;
    try {
      var tmp = mapOf_0([to('%', 'percent'), to('rem', 'cssRem')]);
      // Inline function 'kotlin.collections.associateWith' call
      var this_0 = listOf_0(['em', 'ex', 'ch', 'ic', 'lh', 'rlh', 'vw', 'vh', 'vi', 'vb', 'vmin', 'vmax', 'svb', 'svh', 'svi', 'svmax', 'svmin', 'svw', 'lvb', 'lvh', 'lvi', 'lvmax', 'lvmin', 'lvw', 'dvb', 'dvh', 'dvi', 'dvmax', 'dvmin', 'dvw', 'vi', 'vb', 'cm', 'mm', 'Q', 'pt', 'pc', 'px', 'deg', 'grad', 'rad', 'turn', 's', 'ms', 'Hz', 'kHz', 'dpi', 'dpcm', 'dppx', 'fr', 'number']);
      var result = LinkedHashMap$LinkedHashMap_init_$Create$_0(coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16));
      // Inline function 'kotlin.collections.associateWithTo' call
      var _iterator__ex2g4s = this_0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        result.v3(element, element);
      }
      units = plus_2(tmp, result);
    } catch ($p) {
      var reason = $p;
      properties_initialized_Units_kt_gymxhd = 2;
      staticInitializationFailure(reason);
    }
  }
  function asColorOrNull(_this__u8e3s4, value) {
    if (value === 'currentColor') {
      return new Arg$Property('Color', 'currentColor');
    }
    var tmp;
    if (startsWith(value, '#')) {
      // Inline function 'kotlin.text.trim' call
      var tmp$ret$0 = toString_1(trim(isCharSequence(value) ? value : THROW_CCE()));
      tmp = !contains_0(tmp$ret$0, Char$__init__impl__fq95zl(32));
    } else {
      tmp = false;
    }
    if (tmp) {
      var tmp_0;
      if (value.length <= 5) {
        var tmp_1 = toList_2(drop_0(value, 1));
        tmp_0 = joinToString_0(tmp_1, '', VOID, VOID, VOID, VOID, asColorOrNull$lambda);
      } else {
        tmp_0 = drop_0(value, 1);
      }
      var hexValue = tmp_0;
      var function_0 = hexValue.length === 8 ? 'rgba' : 'rgb';
      return Arg$Function$Function_init_$Create$('Color.' + function_0, new Arg$Hex(hexValue));
    }
    var tmp0 = get_colors();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        // Inline function 'kotlin.text.lowercase' call
        // Inline function 'kotlin.js.asDynamic' call
        if (element.toLowerCase() === value) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var color = tmp$ret$1;
    if (!(color == null)) {
      return new Arg$Property('Colors', color);
    }
    if (startsWith(value, 'rgb') && endsWith(value, ')')) {
      return rgbOrNull(value);
    }
    if (startsWith(value, 'hsl') && endsWith(value, ')')) {
      return hslOrNull(value);
    }
    return null;
  }
  function rgbOrNull(prop) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = split(parenContents(prop), charArrayOf([Char$__init__impl__fq95zl(32), Char$__init__impl__fq95zl(44), Char$__init__impl__fq95zl(47)]));
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(element)) {
        destination.h(element);
      }
    }
    var nums = destination;
    // Inline function 'kotlin.collections.map' call
    var this_0 = take(nums, 3);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_0 = this_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var item = _iterator__ex2g4s_0.k();
      var tmp;
      if (endsWith(item, '%')) {
        // Inline function 'kotlin.text.toFloat' call
        var this_1 = dropLast_0(item, 1);
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$7 = toDouble(this_1);
        tmp = new Arg$Float(tmp$ret$7 / 100);
      } else {
        tmp = new Arg$RawNumber(roundToInt(toDouble(item)));
      }
      var tmp$ret$6 = tmp;
      destination_0.h(tmp$ret$6);
    }
    var params = destination_0;
    if (nums.l() === 3) {
      return new Arg$Function('Color.rgb', params);
    }
    if (nums.l() === 4) {
      // Inline function 'kotlin.let' call
      var it = last(nums);
      var tmp_0;
      if (endsWith(it, '%')) {
        // Inline function 'kotlin.text.toFloat' call
        var this_2 = dropLast_0(it, 1);
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$12 = toDouble(this_2);
        tmp_0 = new Arg$Float(tmp$ret$12 / 100);
      } else {
        // Inline function 'kotlin.text.toFloat' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$15 = toDouble(it);
        tmp_0 = new Arg$Float(tmp$ret$15);
      }
      var alpha = tmp_0;
      return new Arg$Function('Color.rgba', plus_0(take(params, 3), alpha));
    }
    return null;
  }
  function hslOrNull(prop) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = split(parenContents(prop), charArrayOf([Char$__init__impl__fq95zl(32), Char$__init__impl__fq95zl(44), Char$__init__impl__fq95zl(47)]));
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(element)) {
        destination.h(element);
      }
    }
    var nums = destination;
    // Inline function 'kotlin.collections.mapIndexed' call
    var this_0 = take(nums, 3);
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var index = 0;
    var _iterator__ex2g4s_0 = this_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var item = _iterator__ex2g4s_0.k();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var tmp;
      if (checkIndexOverflow(_unary__edvuaz) === 0) {
        var tmp0_elvis_lhs = Arg$UnitNum$Companion$getInstance().he(item, 'deg');
        tmp = tmp0_elvis_lhs == null ? Arg$UnitNum$Companion$getInstance().ke(item + 'deg') : tmp0_elvis_lhs;
      } else {
        var tmp1_elvis_lhs = Arg$UnitNum$Companion$getInstance().he(item, 'percent');
        var tmp_0;
        if (tmp1_elvis_lhs == null) {
          // Inline function 'kotlin.text.toFloat' call
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp$ret$7 = toDouble(item);
          tmp_0 = new Arg$Float(tmp$ret$7);
        } else {
          tmp_0 = tmp1_elvis_lhs;
        }
        tmp = tmp_0;
      }
      var tmp$ret$6 = tmp;
      destination_0.h(tmp$ret$6);
    }
    var params = destination_0;
    if (nums.l() === 3) {
      return new Arg$Function('Color.hsl', params);
    }
    if (nums.l() === 4) {
      // Inline function 'kotlin.let' call
      var it = last(nums);
      var tmp0_elvis_lhs_0 = Arg$UnitNum$Companion$getInstance().he(it, 'percent');
      var tmp_1;
      if (tmp0_elvis_lhs_0 == null) {
        // Inline function 'kotlin.text.toFloat' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$12 = toDouble(it);
        tmp_1 = new Arg$Float(tmp$ret$12);
      } else {
        tmp_1 = tmp0_elvis_lhs_0;
      }
      var alpha = tmp_1;
      return new Arg$Function('Color.hsla', plus_0(take(params, 3), alpha));
    }
    return null;
  }
  function asColorOrNull$lambda(it) {
    return toString(it.c1_1) + toString(it.c1_1);
  }
  function conicGradient(_this__u8e3s4, value) {
    var parts = splitNotInParens(value, Char$__init__impl__fq95zl(44));
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = parts.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var tmp0_safe_receiver = asColorOrNull(Arg$Companion$instance, element);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.h(tmp0_safe_receiver);
      }
    }
    var argsAsColors = destination;
    var angle = Arg$UnitNum$Companion$getInstance().he(substringAfter(substringBefore(parts.m(0), ' at '), 'from '), 'deg');
    // Inline function 'kotlin.takeIf' call
    var this_0 = substringAfter(parts.m(0), 'at ', '');
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_0) > 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_safe_receiver_0 = tmp;
    var tmp_0;
    if (tmp0_safe_receiver_0 == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = position(Arg$Function$Companion$instance, tmp0_safe_receiver_0);
    }
    var position_0 = tmp_0;
    if (argsAsColors.l() === 2) {
      return conicGradientOf(listOfNotNull([argsAsColors.m(0), argsAsColors.m(1), angle, position_0]));
    }
    var mainArgs = listOfNotNull([angle, position_0]);
    var lambdaFunctions = gradientColorStopList(drop(parts, mainArgs.s() ? 0 : 1));
    return conicGradientOf(mainArgs, lambdaFunctions);
  }
  function conicGradientOf(args, lambdaFunctions) {
    lambdaFunctions = lambdaFunctions === VOID ? emptyList() : lambdaFunctions;
    return new Arg$Function('conicGradient', args, lambdaFunctions);
  }
  function gradientColorStopList(values) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(values, 10));
    var _iterator__ex2g4s = values.i();
    while (_iterator__ex2g4s.j()) {
      var item = _iterator__ex2g4s.k();
      var subParts = splitNotInParens(item, Char$__init__impl__fq95zl(32));
      // Inline function 'kotlin.collections.mapNotNull' call
      // Inline function 'kotlin.collections.mapNotNullTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_0 = subParts.i();
      while (_iterator__ex2g4s_0.j()) {
        var element = _iterator__ex2g4s_0.k();
        var tmp0_safe_receiver = Arg$UnitNum$Companion$getInstance().he(element, 'percent');
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          destination_0.h(tmp0_safe_receiver);
        }
      }
      var unitParts = destination_0;
      var tmp$ret$2 = subParts.l() === 1 && unitParts.l() === 1 ? new Arg$Function('setMidpoint', unitParts) : new Arg$Function('add', plus(listOf(ensureNotNull(asColorOrNull(Arg$Companion$instance, subParts.m(0)))), unitParts));
      destination.h(tmp$ret$2);
    }
    return destination;
  }
  function linearGradient(_this__u8e3s4, value) {
    var parts = splitNotInParens(value, Char$__init__impl__fq95zl(44));
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = parts.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var tmp0_safe_receiver = asColorOrNull(Arg$Companion$instance, element);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.h(tmp0_safe_receiver);
      }
    }
    var argsAsColors = destination;
    var firstAsUnitNum = Arg$UnitNum$Companion$getInstance().he(parts.m(0), 'deg');
    var firstHasColor = !(asColorOrNull(Arg$Companion$instance, first_0(splitNotInParens(parts.m(0), Char$__init__impl__fq95zl(32)))) == null);
    // Inline function 'kotlin.collections.partition' call
    var this_0 = split(parts.m(0), charArrayOf([Char$__init__impl__fq95zl(32)]));
    var first = ArrayList$ArrayList_init_$Create$();
    var second = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = this_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var element_0 = _iterator__ex2g4s_0.k();
      if (element_0 === 'left' || element_0 === 'right') {
        first.h(element_0);
      } else {
        second.h(element_0);
      }
    }
    var _destruct__k2r9zo = new Pair(first, second);
    var x = _destruct__k2r9zo.qb();
    var y = _destruct__k2r9zo.rb();
    var tmp = plus(y, x);
    var direction = new Arg$Property('LinearGradient.Direction', joinToString_0(tmp, '', VOID, VOID, VOID, VOID, linearGradient$lambda));
    if (parts.l() === 2 && argsAsColors.l() === 2) {
      return linearGradientOf(argsAsColors);
    }
    if (parts.l() === 3 && argsAsColors.l() === 2) {
      if (!(firstAsUnitNum == null)) {
        return linearGradientOf(plus_0(argsAsColors, firstAsUnitNum));
      }
      if (!firstHasColor) {
        return linearGradientOf(plus_0(argsAsColors, direction));
      }
    }
    var tmp_0;
    if (!firstHasColor) {
      tmp_0 = firstAsUnitNum == null ? direction : firstAsUnitNum;
    } else {
      tmp_0 = null;
    }
    var mainArg = tmp_0;
    var lambdaFunctions = gradientColorStopList(drop(parts, mainArg == null ? 0 : 1));
    return linearGradientOf(listOfNotNull_0(mainArg), lambdaFunctions);
  }
  function linearGradientOf(args, lambdaFunctions) {
    lambdaFunctions = lambdaFunctions === VOID ? emptyList() : lambdaFunctions;
    return new Arg$Function('linearGradient', args, lambdaFunctions);
  }
  function linearGradient$lambda(it) {
    // Inline function 'kotlin.text.replaceFirstChar' call
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(it) > 0) {
      // Inline function 'kotlin.text.uppercase' call
      var this_0 = charCodeAt(it, 0);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$2 = toString(this_0).toUpperCase();
      tmp = toString_1(tmp$ret$2) + substring(it, 1);
    } else {
      tmp = it;
    }
    return tmp;
  }
  function positionOrNull(_this__u8e3s4, value) {
    var position = splitNotInParens(value, Char$__init__impl__fq95zl(32));
    var xEdges = setOf_0(['left', 'right']);
    var yEdges = setOf_0(['top', 'bottom']);
    switch (position.l()) {
      case 1:
        var arg = single_0(position);
        var tmp1_safe_receiver = Arg$UnitNum$Companion$getInstance().ie(arg);
        var tmp;
        if (tmp1_safe_receiver == null) {
          tmp = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp = Arg$Function$Function_init_$Create$('CSSPosition', tmp1_safe_receiver);
        }

        var tmp2_elvis_lhs = tmp;
        var tmp_0 = tmp2_elvis_lhs == null ? Arg$Property$Companion$instance.le('CSSPosition', arg) : tmp2_elvis_lhs;
        break;
      case 2:
        // Inline function 'kotlin.collections.mapNotNull' call

        // Inline function 'kotlin.collections.mapNotNullTo' call

        var destination = ArrayList$ArrayList_init_$Create$();
        // Inline function 'kotlin.collections.forEach' call

        var _iterator__ex2g4s = position.i();
        while (_iterator__ex2g4s.j()) {
          var element = _iterator__ex2g4s.k();
          var tmp0_safe_receiver = Arg$UnitNum$Companion$getInstance().ie(element);
          if (tmp0_safe_receiver == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            destination.h(tmp0_safe_receiver);
          }
        }

        var units = destination;
        switch (units.l()) {
          case 0:
            // Inline function 'kotlin.collections.filter' call

            // Inline function 'kotlin.collections.filterTo' call

            var destination_0 = ArrayList$ArrayList_init_$Create$();
            var _iterator__ex2g4s_0 = position.i();
            while (_iterator__ex2g4s_0.j()) {
              var element_0 = _iterator__ex2g4s_0.k();
              if (!(element_0 === 'center')) {
                destination_0.h(element_0);
              }
            }

            var notCenter = destination_0;
            switch (notCenter.l()) {
              case 0:
                var tmp_1 = new Arg$Property('CSSPosition', 'Center');
                break;
              case 1:
                tmp_1 = Arg$Property$Companion$instance.le('CSSPosition', single_0(notCenter));
                break;
              case 2:
                // Inline function 'kotlin.collections.partition' call

                var first = ArrayList$ArrayList_init_$Create$();
                var second = ArrayList$ArrayList_init_$Create$();
                var _iterator__ex2g4s_1 = notCenter.i();
                while (_iterator__ex2g4s_1.j()) {
                  var element_1 = _iterator__ex2g4s_1.k();
                  if (xEdges.t(element_1)) {
                    first.h(element_1);
                  } else {
                    second.h(element_1);
                  }
                }

                var _destruct__k2r9zo = new Pair(first, second);
                var x = _destruct__k2r9zo.qb();
                var y = _destruct__k2r9zo.rb();
                tmp_1 = Arg$Property$Companion$instance.le('CSSPosition', '' + singleOrNull(y) + '-' + singleOrNull(x));
                break;
              default:
                // Inline function 'kotlin.error' call

                var message = 'Unexpected notCenter size: ' + notCenter.l();
                throw IllegalStateException$IllegalStateException_init_$Create$_0(toString_1(message));
            }

            var tmp_2 = tmp_1;
            break;
          case 1:
            var centerIndex = position.p1('center');
            var tmp$ret$15;
            $l$block_0: {
              // Inline function 'kotlin.collections.singleOrNull' call
              var single = null;
              var found = false;
              var _iterator__ex2g4s_2 = xEdges.i();
              while (_iterator__ex2g4s_2.j()) {
                var element_2 = _iterator__ex2g4s_2.k();
                if (position.t(element_2)) {
                  if (found) {
                    tmp$ret$15 = null;
                    break $l$block_0;
                  }
                  single = element_2;
                  found = true;
                }
              }
              if (!found) {
                tmp$ret$15 = null;
                break $l$block_0;
              }
              tmp$ret$15 = single;
            }

            var xEdge = tmp$ret$15;
            var tmp_3;
            if (!(centerIndex === -1)) {
              var x_0 = centerIndex === 0 ? edge('center-x') : single_0(units);
              var y_0 = centerIndex === 1 ? edge('center-y') : single_0(units);
              tmp_3 = new Arg$Function('CSSPosition', listOf_0([x_0, y_0]));
            } else if (!(xEdge == null)) {
              var yFun = new Arg$Function('Edge.Top', units);
              tmp_3 = new Arg$Function('CSSPosition', listOf_0([edge(xEdge), yFun]));
            } else {
              var tmp$ret$17;
              $l$block_2: {
                // Inline function 'kotlin.collections.singleOrNull' call
                var single_1 = null;
                var found_0 = false;
                var _iterator__ex2g4s_3 = yEdges.i();
                while (_iterator__ex2g4s_3.j()) {
                  var element_3 = _iterator__ex2g4s_3.k();
                  if (position.t(element_3)) {
                    if (found_0) {
                      tmp$ret$17 = null;
                      break $l$block_2;
                    }
                    single_1 = element_3;
                    found_0 = true;
                  }
                }
                if (!found_0) {
                  tmp$ret$17 = null;
                  break $l$block_2;
                }
                tmp$ret$17 = single_1;
              }
              var tmp5_elvis_lhs = tmp$ret$17;
              var tmp_4;
              if (tmp5_elvis_lhs == null) {
                return null;
              } else {
                tmp_4 = tmp5_elvis_lhs;
              }
              var yEdge = tmp_4;
              var xFun = new Arg$Function('Edge.Left', units);
              tmp_3 = new Arg$Function('CSSPosition', listOf_0([xFun, edge(yEdge)]));
            }

            tmp_2 = tmp_3;
            break;
          case 2:
            tmp_2 = new Arg$Function('CSSPosition', units);
            break;
          default:
            // Inline function 'kotlin.error' call

            var message_0 = 'Unexpected units size: ' + units.l();
            throw IllegalStateException$IllegalStateException_init_$Create$_0(toString_1(message_0));
        }

        tmp_0 = tmp_2;
        break;
      case 3:
        var tmp$ret$20;
        $l$block_3: {
          // Inline function 'kotlin.collections.indexOfFirst' call
          var index = 0;
          var _iterator__ex2g4s_4 = position.i();
          while (_iterator__ex2g4s_4.j()) {
            var item = _iterator__ex2g4s_4.k();
            if (xEdges.t(item)) {
              tmp$ret$20 = index;
              break $l$block_3;
            }
            index = index + 1 | 0;
          }
          tmp$ret$20 = -1;
        }

        // Inline function 'kotlin.let' call

        var it = tmp$ret$20;
        var xIndex = it === -1 ? position.p1('center') : it;
        var tmp$ret$24;
        $l$block_4: {
          // Inline function 'kotlin.collections.indexOfFirst' call
          var index_0 = 0;
          var _iterator__ex2g4s_5 = position.i();
          while (_iterator__ex2g4s_5.j()) {
            var item_0 = _iterator__ex2g4s_5.k();
            if (yEdges.t(item_0)) {
              tmp$ret$24 = index_0;
              break $l$block_4;
            }
            index_0 = index_0 + 1 | 0;
          }
          tmp$ret$24 = -1;
        }

        // Inline function 'kotlin.let' call

        var it_0 = tmp$ret$24;
        var yIndex = it_0 === -1 ? position.p1('center') : it_0;
        var tmp6_elvis_lhs = singleOrNull(minus(numberRangeToNumber(0, 2), setOf_0([xIndex, yIndex])));
        var tmp_5;
        if (tmp6_elvis_lhs == null) {
          return null;
        } else {
          tmp_5 = tmp6_elvis_lhs;
        }

        var unitIndex = tmp_5;
        var tmp7_elvis_lhs = Arg$UnitNum$Companion$getInstance().ie(position.m(unitIndex));
        var tmp_6;
        if (tmp7_elvis_lhs == null) {
          return null;
        } else {
          tmp_6 = tmp7_elvis_lhs;
        }

        var unit = tmp_6;
        var tmp_7;
        if ((xIndex + 1 | 0) === unitIndex) {
          tmp_7 = edge_0(position.m(xIndex), unit);
        } else {
          // Inline function 'kotlin.let' call
          var it_1 = position.m(xIndex);
          var tmp$ret$28 = it_1 === 'center' ? 'center-x' : it_1;
          tmp_7 = edge(tmp$ret$28);
        }

        var xArg = tmp_7;
        var tmp_8;
        if ((yIndex + 1 | 0) === unitIndex) {
          tmp_8 = edge_0(position.m(yIndex), unit);
        } else {
          // Inline function 'kotlin.let' call
          var it_2 = position.m(yIndex);
          var tmp$ret$30 = it_2 === 'center' ? 'center-y' : it_2;
          tmp_8 = edge(tmp$ret$30);
        }

        var yArg = tmp_8;
        tmp_0 = new Arg$Function('CSSPosition', listOf_0([xArg, yArg]));
        break;
      case 4:
        var xIndex_0 = xEdges.t(position.m(0)) ? 0 : 2;
        var tmp8_elvis_lhs = Arg$UnitNum$Companion$getInstance().ie(position.m(xIndex_0 + 1 | 0));
        var tmp_9;
        if (tmp8_elvis_lhs == null) {
          return null;
        } else {
          tmp_9 = tmp8_elvis_lhs;
        }

        var xUnit = tmp_9;
        var tmp9_elvis_lhs = Arg$UnitNum$Companion$getInstance().ie(position.m(3 - xIndex_0 | 0));
        var tmp_10;
        if (tmp9_elvis_lhs == null) {
          return null;
        } else {
          tmp_10 = tmp9_elvis_lhs;
        }

        var yUnit = tmp_10;
        tmp_0 = new Arg$Function('CSSPosition', listOf_0([edge_0(position.m(xIndex_0), xUnit), edge_0(position.m(2 - xIndex_0 | 0), yUnit)]));
        break;
      default:
        tmp_0 = null;
        break;
    }
    var tmp10_safe_receiver = tmp_0;
    var tmp_11;
    if (tmp10_safe_receiver == null) {
      tmp_11 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_12;
      var validPositions = setOf_0(['Top', 'TopRight', 'Right', 'BottomRight', 'Bottom', 'BottomLeft', 'Left', 'TopLeft', 'Center']);
      if (!startsWith(tmp10_safe_receiver.toString(), 'CSSPosition.') || validPositions.t(substringAfter(tmp10_safe_receiver.toString(), '.'))) {
        tmp_12 = tmp10_safe_receiver;
      } else {
        tmp_12 = null;
      }
      tmp_11 = tmp_12;
    }
    return tmp_11;
  }
  function position(_this__u8e3s4, value) {
    var tmp0_elvis_lhs = positionOrNull(_this__u8e3s4, value);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'Invalid position: ' + value;
      throw IllegalStateException$IllegalStateException_init_$Create$_0(toString_1(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function edge(name) {
    return Arg$Property$Companion$instance.le('Edge', name);
  }
  function edge_0(name, unit) {
    return Arg$Function$Function_init_$Create$('Edge.' + kebabToPascalCase(name), unit);
  }
  function radialGradient(_this__u8e3s4, value) {
    var parts = splitNotInParens(value, Char$__init__impl__fq95zl(44));
    // Inline function 'kotlin.takeIf' call
    var this_0 = substringBefore(parts.m(0), ' at ');
    var tmp;
    if (asColorOrNull(Arg$Companion$instance, splitNotInParens(this_0, Char$__init__impl__fq95zl(32)).m(0)) == null) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_safe_receiver = tmp;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      var shapeParts = splitNotInParens(tmp0_safe_receiver, Char$__init__impl__fq95zl(32));
      var tmp_1;
      var tmp$ret$4;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_2;
        if (isInterface(shapeParts, Collection)) {
          tmp_2 = shapeParts.s();
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          tmp$ret$4 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = shapeParts.i();
        while (_iterator__ex2g4s.j()) {
          var element = _iterator__ex2g4s.k();
          if (element === 'circle') {
            tmp$ret$4 = true;
            break $l$block_0;
          }
        }
        tmp$ret$4 = false;
      }
      if (tmp$ret$4) {
        tmp_1 = 'Circle';
      } else {
        tmp_1 = 'Ellipse';
      }
      var shape = tmp_1;
      // Inline function 'kotlin.collections.map' call
      var this_1 = minus(shapeParts, setOf_0(['circle', 'ellipse']));
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var _iterator__ex2g4s_0 = this_1.i();
      while (_iterator__ex2g4s_0.j()) {
        var item = _iterator__ex2g4s_0.k();
        var tmp0_elvis_lhs = Arg$UnitNum$Companion$getInstance().ie(item);
        var tmp$ret$8 = tmp0_elvis_lhs == null ? Arg$Property$Companion$instance.le('RadialGradient.Extent', item) : tmp0_elvis_lhs;
        destination.h(tmp$ret$8);
      }
      var shapeSize = destination;
      tmp_0 = shapeSize.s() ? new Arg$Property('RadialGradient.Shape', shape) : new Arg$Function('RadialGradient.Shape.' + shape, shapeSize);
    }
    var shape_0 = tmp_0;
    // Inline function 'kotlin.takeIf' call
    var this_2 = substringAfter(parts.m(0), 'at ', '');
    var tmp_3;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(this_2) > 0) {
      tmp_3 = this_2;
    } else {
      tmp_3 = null;
    }
    var tmp1_safe_receiver = tmp_3;
    var tmp_4;
    if (tmp1_safe_receiver == null) {
      tmp_4 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_4 = position(Arg$Function$Companion$instance, tmp1_safe_receiver);
    }
    var position_0 = tmp_4;
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_1 = parts.i();
    while (_iterator__ex2g4s_1.j()) {
      var element_0 = _iterator__ex2g4s_1.k();
      var tmp0_safe_receiver_0 = asColorOrNull(Arg$Companion$instance, element_0);
      if (tmp0_safe_receiver_0 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination_0.h(tmp0_safe_receiver_0);
      }
    }
    var argsAsColors = destination_0;
    if (argsAsColors.l() === 2) {
      return radialGradientOf(listOfNotNull([argsAsColors.m(0), argsAsColors.m(1), shape_0, position_0]));
    }
    var mainArgs = listOfNotNull([shape_0, position_0]);
    var lambdaFunctions = gradientColorStopList(drop(parts, mainArgs.s() ? 0 : 1));
    return radialGradientOf(mainArgs, lambdaFunctions);
  }
  function radialGradientOf(args, lambdaFunctions) {
    lambdaFunctions = lambdaFunctions === VOID ? emptyList() : lambdaFunctions;
    return new Arg$Function('radialGradient', args, lambdaFunctions);
  }
  function transition(_this__u8e3s4, property, duration, remainingArgs) {
    duration = duration === VOID ? null : duration;
    remainingArgs = remainingArgs === VOID ? emptyList() : remainingArgs;
    var firstParams = listOfNotNull([property, duration]);
    switch (remainingArgs.l()) {
      case 0:
      case 2:
        var tmp = transitionOf(plus(firstParams, remainingArgs));
        break;
      case 1:
        // Inline function 'kotlin.let' call

        var it = single_0(remainingArgs);
        var tmp_0;
        if (it instanceof Arg$UnitNum) {
          tmp_0 = new Arg$NamedArg('delay', it);
        } else {
          tmp_0 = it;
        }

        var thirdArg = tmp_0;
        tmp = transitionOf(plus_0(firstParams, thirdArg));
        break;
      default:
        // Inline function 'kotlin.error' call

        var message = 'Invalid transition';
        throw IllegalStateException$IllegalStateException_init_$Create$_0(toString_1(message));
    }
    return tmp;
  }
  function transitionOf(args) {
    var tmp;
    if (first_0(args) instanceof Arg$Function) {
      tmp = 'group';
    } else {
      tmp = 'of';
    }
    var function_0 = tmp;
    return new Arg$Function('Transition.' + function_0, args);
  }
  function get_Losses() {
    _init_properties_Main_kt__xi25uv();
    return Losses;
  }
  var Losses;
  function get_Comment() {
    _init_properties_Main_kt__xi25uv();
    return Comment;
  }
  var Comment;
  function get_Definition() {
    _init_properties_Main_kt__xi25uv();
    return Definition;
  }
  var Definition;
  function get_Use() {
    _init_properties_Main_kt__xi25uv();
    return Use;
  }
  var Use;
  function Loss(pattern, advice) {
    this.jg_1 = advice;
    this.kg_1 = Regex$Regex_init_$Create$(pattern, RegexOption$IGNORE_CASE$getInstance());
  }
  function withoutComments(_this__u8e3s4) {
    _init_properties_Main_kt__xi25uv();
    var tmp2 = get_Comment();
    // Inline function 'kotlin.text.replace' call
    var transform = withoutComments$lambda;
    return tmp2.k9(_this__u8e3s4, transform);
  }
  function unknownVariables(css) {
    _init_properties_Main_kt__xi25uv();
    var tmp = get_Definition().i9(css);
    var defined = toSet_1(map(tmp, unknownVariables$lambda));
    var tmp_0 = get_Use().i9(css);
    var tmp_1 = filter(tmp_0, unknownVariables$lambda_0(defined));
    return toList_1(map(tmp_1, unknownVariables$lambda_1));
  }
  function nestedRules(css) {
    _init_properties_Main_kt__xi25uv();
    var openings = ArrayDeque$ArrayDeque_init_$Create$();
    var start = 0;
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.text.forEachIndexed' call
    var index = 0;
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(css)) {
      var item = charSequenceGet(css, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (item === Char$__init__impl__fq95zl(123)) {
        var selector = substring_0(css, start, _unary__edvuaz);
        var tmp;
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!openings.s()) {
          var tmp$ret$7;
          $l$block_0: {
            // Inline function 'kotlin.collections.none' call
            var tmp_0;
            if (isInterface(openings, Collection)) {
              tmp_0 = openings.s();
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              tmp$ret$7 = true;
              break $l$block_0;
            }
            var _iterator__ex2g4s = openings.i();
            while (_iterator__ex2g4s.j()) {
              var element = _iterator__ex2g4s.k();
              if (startsWith(element, '@')) {
                tmp$ret$7 = false;
                break $l$block_0;
              }
            }
            tmp$ret$7 = true;
          }
          tmp = tmp$ret$7;
        } else {
          tmp = false;
        }
        if (tmp) {
          this_0.h(to(start, selector));
        }
        // Inline function 'kotlin.text.trim' call
        var tmp$ret$9 = toString_1(trim(isCharSequence(selector) ? selector : THROW_CCE()));
        openings.db(tmp$ret$9);
      } else if (item === Char$__init__impl__fq95zl(125)) {
        openings.gb();
      }
      if (item === Char$__init__impl__fq95zl(123) || item === Char$__init__impl__fq95zl(125) || item === Char$__init__impl__fq95zl(59))
        start = _unary__edvuaz + 1 | 0;
    }
    return this_0.d4();
  }
  function lossesOf(css) {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = get_Losses();
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.i();
    while (_iterator__ex2g4s.j()) {
      var element = _iterator__ex2g4s.k();
      var tmp = element.kg_1.i9(css);
      var list = map(tmp, lossesOf$lambda(element));
      addAll_0(destination, list);
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = unknownVariables(css);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_0 = this_0.i();
    while (_iterator__ex2g4s_0.j()) {
      var item = _iterator__ex2g4s_0.k();
      var at = item.qb();
      var text = item.rb();
      var tmp$ret$5 = new Triple(at, text, 'comes out as invalid code: MyVar.value()');
      destination_0.h(tmp$ret$5);
    }
    var tmp_0 = plus(destination, destination_0);
    // Inline function 'kotlin.collections.map' call
    var this_1 = nestedRules(css);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_1 = this_1.i();
    while (_iterator__ex2g4s_1.j()) {
      var item_0 = _iterator__ex2g4s_1.k();
      var at_0 = item_0.qb();
      var text_0 = item_0.rb();
      var tmp$ret$8 = new Triple(at_0, text_0, 'nested: the whole rule around it is dropped, unnest it');
      destination_1.h(tmp$ret$8);
    }
    // Inline function 'kotlin.collections.map' call
    var this_2 = plus(tmp_0, destination_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_2 = this_2.i();
    while (_iterator__ex2g4s_2.j()) {
      var item_1 = _iterator__ex2g4s_2.k();
      var at_1 = item_1.qb();
      var match = item_1.rb();
      var advice = item_1.od();
      // Inline function 'kotlin.text.trim' call
      var text_1 = toString_1(trim(isCharSequence(match) ? match : THROW_CCE()));
      var start = at_1 + indexOf_0(match, text_1) | 0;
      // Inline function 'kotlin.text.count' call
      var count = 0;
      var indexedObject = substring_0(css, 0, start);
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(indexedObject)) {
        var element_0 = charSequenceGet(indexedObject, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (element_0 === Char$__init__impl__fq95zl(10)) {
          count = count + 1 | 0;
        }
      }
      var line = count + 1 | 0;
      // Inline function 'kotlin.text.replace' call
      var tmp$ret$15 = Regex$Regex_init_$Create$_0('\\s+').j9(text_1, ' ');
      var tmp$ret$11 = to(line, 'line ' + line + ': `' + take_0(tmp$ret$15, 70) + '`: ' + advice);
      destination_2.h(tmp$ret$11);
    }
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_1 = lossesOf$lambda_0;
    var tmp$ret$17 = new sam$kotlin_Comparator$0_3(tmp_1);
    // Inline function 'kotlin.collections.map' call
    var this_3 = sortedWith(destination_2, tmp$ret$17);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_3 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
    var _iterator__ex2g4s_3 = this_3.i();
    while (_iterator__ex2g4s_3.j()) {
      var item_2 = _iterator__ex2g4s_3.k();
      var tmp$ret$20 = item_2.mb_1;
      destination_3.h(tmp$ret$20);
    }
    return destination_3;
  }
  function main() {
    _init_properties_Main_kt__xi25uv();
    var tmp = process.argv[2];
    var file = tmp == null || typeof tmp === 'string' ? tmp : THROW_CCE();
    var css = Fs.readFileSync(file == null ? 0 : file, 'utf8');
    if (isBlank(css))
      return Unit$instance;
    println(joinToString_0(css2kobwebAsCode(css), ''));
    var losses = lossesOf(withoutComments(css));
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!losses.s()) {
      println('\n// TO REDO BY HAND, the converter does not handle it:');
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = losses.i();
      while (_iterator__ex2g4s.j()) {
        var element = _iterator__ex2g4s.k();
        println('// - ' + element);
      }
    }
  }
  function sam$kotlin_Comparator$0_3(function_0) {
    this.lg_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_3).ja = function (a, b) {
    return this.lg_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).compare = function (a, b) {
    return this.ja(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).g2 = function () {
    return this.lg_1;
  };
  protoOf(sam$kotlin_Comparator$0_3).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, Comparator)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.g2(), other.g2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_3).hashCode = function () {
    return hashCode_0(this.g2());
  };
  function withoutComments$lambda(match) {
    _init_properties_Main_kt__xi25uv();
    var tmp0 = match.x();
    // Inline function 'kotlin.text.replace' call
    return Regex$Regex_init_$Create$_0('[^\n]').j9(tmp0, ' ');
  }
  function unknownVariables$lambda(it) {
    _init_properties_Main_kt__xi25uv();
    return it.ha().m(1);
  }
  function unknownVariables$lambda_0($defined) {
    return function (it) {
      return !$defined.t(it.ha().m(1));
    };
  }
  function unknownVariables$lambda_1(it) {
    _init_properties_Main_kt__xi25uv();
    return to(it.l9().lc_1, it.x());
  }
  function lossesOf$lambda($loss) {
    return function (it) {
      return new Triple(it.l9().lc_1, it.x(), $loss.jg_1);
    };
  }
  function lossesOf$lambda_0(a, b) {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.lb_1;
    var tmp$ret$2 = b.lb_1;
    return compareValues(tmp, tmp$ret$2);
  }
  var properties_initialized_Main_kt_gqj46d;
  function _init_properties_Main_kt__xi25uv() {
    var state = properties_initialized_Main_kt_gqj46d;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Main_kt_gqj46d = 0;
    try {
      Losses = listOf_0([new Loss('@(media|supports|container|layer|font-face|property)\\b[^{;]*', 'dropped, with what it contains'), new Loss('[^;{}]*!\\s*important', '!important dropped'), new Loss('--[\\w-]+\\s*:[^;}]*', 'variable replaced by its value: use a StyleVariable to keep it'), new Loss('[\\w-]+\\s*:[^;{}]*color-mix\\([^;}]*', 'converted wrongly: write it with colorMix(\u2026)'), new Loss('box-shadow\\s*:(\\([^()]*(\\([^()]*\\)[^()]*)*\\)|[^;,(}])*,[^;}]*', 'several shadows merged into one: BoxShadow.of(\u2026) for each'), new Loss('[\\w-]+\\s*:[^;{}]*url\\(\\s*["\']?[a-z]+:[^)]*', 'address with a scheme: cut at its colon')]);
      Comment = Regex$Regex_init_$Create$_0('/\\*[\\s\\S]*?\\*/');
      Definition = Regex$Regex_init_$Create$_0('(--[\\w-]+)\\s*:');
      Use = Regex$Regex_init_$Create$_0('var\\(\\s*(--[\\w-]+)[^)]*\\)');
    } catch ($p) {
      var reason = $p;
      properties_initialized_Main_kt_gqj46d = 2;
      staticInitializationFailure(reason);
    }
  }
  function mainWrapper() {
    main();
  }
  //region block: post-declaration
  protoOf(InternalHashMap).b5 = containsAllEntries;
  protoOf(Arg$Function).xe = asCodeBlocks$default;
  protoOf(ParsedStyleBlock).xe = asCodeBlocks$default;
  protoOf(ParsedKeyframes).xe = asCodeBlocks$default;
  protoOf(ParsedCssStyles).xe = asCodeBlocks$default;
  protoOf(ParsedBlocks).xe = asCodeBlocks$default;
  //endregion
  //region block: init
  Char$static_init_state = 1;
  Enum$Companion$instance = new Enum$Companion();
  Long$static_init_state = 1;
  properties_initialized_bitUtils_kt_i2bo3e = 1;
  Unit$instance = new Unit();
  ArrayList$static_init_state = 1;
  _stableSortingIsSupported = null;
  InternalHashMap$Companion$instance = new InternalHashMap$Companion();
  properties_initialized_console_kt_gll9dl = 1;
  properties_initialized_primitives_kt_jle18u = 1;
  Regex$static_init_state = 1;
  RegexOption$static_init_state = 1;
  _no_name_provided_$static_init_state_6m2dco = 1;
  properties_initialized_stringJs_kt_nta8o4 = 1;
  AbstractList$SubList$static_init_state = 1;
  AbstractList$Companion$instance = new AbstractList$Companion();
  AbstractMap$Companion$instance = new AbstractMap$Companion();
  AbstractSet$Companion$instance = new AbstractSet$Companion();
  ArrayDeque$static_init_state = 1;
  EmptyIterator$instance = new EmptyIterator();
  IntRange$static_init_state = 1;
  IntProgression$Companion$instance = new IntProgression$Companion();
  LinesIterator$State$instance = new LinesIterator$State();
  UShort$static_init_state = 1;
  Arg$Literal$Companion$instance = new Arg$Literal$Companion();
  Arg$UnitNum$Normal$static_init_state = 1;
  Arg$UnitNum$Calc$static_init_state = 1;
  Arg$UnitNum$Function$static_init_state = 1;
  Arg$UnitNum$Auto$static_init_state = 1;
  Arg$UnitNum$static_init_state = 1;
  Arg$Property$Companion$instance = new Arg$Property$Companion();
  Arg$Function$Companion$instance = new Arg$Function$Companion();
  Arg$Companion$instance = new Arg$Companion();
  CodeElement$static_init_state = 1;
  properties_initialized_Properties_kt_ms4c8b = 1;
  properties_initialized_Colors_kt_23tfjm = 1;
  properties_initialized_CssRules_kt_dvik5m = 1;
  properties_initialized_ShorthandProperties_kt_e0cic2 = 1;
  properties_initialized_Units_kt_gymxhd = 1;
  properties_initialized_Main_kt_gqj46d = 1;
  //endregion
  //region block: eager init
  ToStringTable = makeToStringTable();
  VOID = void 0;
  //endregion
  mainWrapper();
  return _;
}(module.exports, require('node:fs')));

//# sourceMappingURL=css2kobweb.js.map
