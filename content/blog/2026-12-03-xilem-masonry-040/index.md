+++
title = "Xilem 0.5.0 and Masonry 0.5.0 release"
authors = ["Olivier Faure"]
+++

We have released [Xilem v0.5.0] and [Masonry v0.5.0].

Masonry is the widget system developed by Linebender. It provides a non-opinionated retained widget tree, designed as a base layer for high-level GUI frameworks.

Xilem is our flagship GUI project, inspired by SwiftUI, which uses Masonry for its widgets. It lets you build user interfaces declaratively by composing lightweight views together, and will diff them to provide minimal updates to a retained layer.

## Notable changes

This is a transitory release, with lots of small quality-of-life improvements.
We expect to make a more impactful release before the end of the year.

### Subwindows

Masonry now has "subwindows", which are graphical elements that display on top of everything else in the UI.

Subwindows can be persistent, or they can be "attached" to a widget, in which case they disappear when the widget does.

Current built-in subwindows include `Selector` for multi-options menus and `Tooltip` for hover tooltips. Tooltips are small text boxes by default, but Masonry provides the components to make anything into a tooltip.

![Screenshot of Selector subwindow](screenshot_menu.png)

![Screenshot of Tooltip subwindow](screenshot_tooltip.png)


### Property cascading

We've added a basic property cascading system, based on a new `PropertyStack` type.

Property cascading lets you set up a theme so that a widget has certain properties (e.g. a certain background color) by default, and a different properties when the widget is hovered, focused, clicked, etc.

While Masonry doesn't have a proper Light/Dark mode system yet, property cascading also lets you emulate one.


### New layout system

Masonry has a new layout system, which works closer to CSS engines and gets us better compliance with the specs for Flex and Grid containers.

Widgets can now specify size constraints, and users can specify properties for widgets to force them to be a certain size.

The new system also reads some properties from all widgets by default such as background color, padding and corner radius, so that most widgets can display a background by default.


### Masonry Testing uses Vello CPU

Masonry's testing harness now uses Vello CPU as its renderer. This has two major impacts:

- Screenshot tests run much, *much* faster without the need to set up a WGPU context every time.
- Screenshot tests are deterministic, and the screenshot tolerance parameter has been removed.


### Gallery example

Masonry has a new gallery example which showcases our different widgets.

![Screenshot of widget gallery](screenshot_gallery.png)



## Changelog

### Xilem

- [#1868] fix(xilem_masonry): insert ZStack elements at splice index (@Hobr)
- [#1822] xilem: WindowView::with_default_properties for runtime theme swap (@mark-ik)
- [#1830] Adds initial Linux-specific window attributes (@crutchcorn)
- [#1831] Apply default font to fix number rendering in fontconfig environments (@crutchcorn)
- [#1801] docs: document running Android examples with cargo-apk (@SAY-5)
- [#1783] feat: `app.with_on_start()` function (@l0uisgrange)
- [#1782] feat: `WindowOptions` for macOS (@l0uisgrange)
- [#1772] feat: `label()` letter/word spacing (@l0uisgrange)
- [#1776] Add option to set default base color to Xilem apps (@RagibHasin)
- [#1683] Check keep_running after Action state mutations (@backkem)
- [#1673] Expose some Label widget options from Label view (@RagibHasin)
- [#1672] Expose Portal widget options form Portal view (@RagibHasin)
- [#1644] xilem_web: Pass `State` to `after_build` and `after_rebuild` methods (@flosse)
- [#780] xilem_web: Add open and save file example (@flosse)
- [#1520] Fix Portal view internals (@PoignardAzur)
- [#1503] Split off code into new `xilem_masonry` crate (@PoignardAzur)
- [#1507] Write guidelines for writing Xilem doc examples (@PoignardAzur)
- [#1488] Rename map_message to map_message_result and add some documentation. (@PoignardAzur)
- [#1500] Remove `ViewCtx::state_changed` (@PoignardAzur)
- [#1505] Accept state in initializer of `task` view of Xilem (@RagibHasin)
- [#1486] Remove unused `AsyncCtx` and `PhantomView` traits (@PoignardAzur)
- [#1479] Use `SystemUi` for labels in Xilem by default (@DJMcNab)
- [#1476] Use random view ids for more views (@DJMcNab)
- [#1470] Rename MessageContext to MessageCtx (@PoignardAzur)
- [#1471] Lift common `View` wrappers to xilem-core (@RagibHasin)
- [#1443] Add Xilem controls to edit text views' size. (@PoignardAzur)


### Masonry

- [#1895] Add RenderRootSignal::UnhandledTextEvent - #1895 (@PoignardAzur)
- [#1894] Add scene validation to paint pass (@PoignardAzur)
- [#1889] Add Masonry tooltip events (@PoignardAzur)
- [#1888] Remove PaintLayerMode and LayerCollector (@PoignardAzur)
- [#1884] Have TestHarness methods use WidgetTag instead of WidgetId (@PoignardAzur)
- [#1880] Add SubwindowId type (@PoignardAzur)
- [#1873] Fix Selector menu to use attached subwindows (@PoignardAzur)
- [#1854] masonry: Add `RenderRoot::scale_factor` and wire up scale factor in `TestHarness` (@tomcur)
- [#1853] masonry: Fix crash when adding children during pointer event handling (@tomcur)
- [#1839] Remove screenshot tolerance from tests (@Una539)
- [#1832] Fix TextInput placeholder invisible to assistive technologies (@Stasshe)
- [#1821] masonry: allow swapping tree-wide default properties at runtime (@mark-ik)
- [#1798] MacOS: Present next frame in single CATransaction when resized from bottom left (@noelgbl)
- [#1806] Remove `ComposeCtx::needs_compose`. (@xStrom)
- [#1804] Make scale factor more widely accessible. (@xStrom)
- [#1807] Remove `Ctx::window_origin`. (@xStrom)
- [#1808] Rename `WidgetState::paint_insets` to `paint_box_insets`. (@xStrom)
- [#1773] Make Scrollbar auto-hideable (@RagibHasin)
- [#1791] Add `Rect` support for `ObjectFit::affine`. (@xStrom)
- [#1771] Make Scrollbar collapse when not hovered (@RagibHasin)
- [#1769] Fix Parley glyph y-offset rendering (@waywardmonkeys)
- [#1762] Add TestHarness::redraw method (@PoignardAzur)
- [#1763] Change TestHarness's window_size argument to be PhysicalSize (@PoignardAzur)
- [#1739] Switch masonry_testing to using vello_cpu and tweak screenshot defaults (@PoignardAzur)
- [#1743] Add `NewWidget::with_erased_tag()` method (@PoignardAzur)
- [#1706] Add `Pagination` widget. (@xStrom)
- [#1551] Fix jittering during window resize on MacOS for WGPU/Metal (@noelgbl)
- [#1697] radio button: Don't stroke the border twice (@waywardmonkeys)
- [#1690] Add `LayoutCtx::child_is_stashed` method (@PoignardAzur)
- [#1677] Add `action` pass. (@xStrom)
- [#1676] Add `Svg` widget. (@xStrom)
- [#1668] Use PropertySet type in more places (@PoignardAzur)
- [#1678] Use glob imports in `theme.rs` (@PoignardAzur)
- [#1671] Improve baseline support across all widgets. (@xStrom)
- [#1591] Add Selector layer (@PoignardAzur)
- [#1675] Make `ObjectFit` more generally useful and fix `MinContent`. (@xStrom)
- [#1663] Add concept of "attached layers" to Masonry (@PoignardAzur)
- [#1674] Fix alignment of oversized children. (@xStrom)
- [#1670] Fix Slider widget not working with non-mouse pointers (@RagibHasin)
- [#1654] Add `StepInput` widget. (@xStrom)
- [#1659] Add `Widget::propagates_pointer_interaction` method. (@PoignardAzur)
- [#1665] Improve `Label` text layout caching. (@xStrom)
- [#1661] Add `Update::FontsChanged`. (@xStrom)
- [#1660] Add CollapsePanel and DisclosureButton widgets (@PoignardAzur)
- [#1647] Give focus to TextArea when clicking TextInput padding (@PoignardAzur)
- [#1648] Allow bubbling of events targeting disabled widgets. (@PoignardAzur)
- [#1641] Add `Divider` widget. (@xStrom)
- [#1607] Implement borders in Masonry Core. (@xStrom)
- [#1593] Implement `Background` in Masonry Core. (@xStrom)
- [#1606] Implement `Padding` in Masonry Core. (@xStrom)
- [#1630] Add an initial widget gallery for Masonry (@waywardmonkeys)
- [#1632] Add `TestHarness::print_render_snapshot()` method (@PoignardAzur)
- [#1633] Add `TestHarness::accessibility_click_on()` method (@PoignardAzur)
- [#1622] Redefine `WidgetState::paint_rect`. (@xStrom)
- [#1619] Remove `WidgetState::layout_rect`. (@xStrom)
- [#1615] Fix scrolling a nested child into view. (@xStrom)
- [#1618] Fix various widget baselines. (@xStrom)
- [#1616] Simplify `Flex` baseline calculation. (@xStrom)
- [#1617] Fix baseline pixel snapping. (@xStrom)
- [#1596] masonry: add keyboard + accessibility scrolling for Portal/ScrollBar (@waywardmonkeys)
- [#1608] masonry: improve Slider accessibility metadata (@waywardmonkeys)
- [#1604] masonry_winit: Remove window ID from on_wgpu_ready (@waywardmonkeys)
- [#1595] Add `Property::matches` method. (@xStrom)
- [#1600] masonry_winit: allow configuring WGPU device request (@waywardmonkeys)
- [#1590] Implement `BoxShadow` in Masonry Core. (@xStrom)
- [#1586] masonry_winit: add AppDriver::on_wgpu_ready callback (@waywardmonkeys)
- [#1587] Fix `Portal` scrollbar rendering. (@xStrom)
- [#1541] Add Tooltip layer (@PoignardAzur)
- [#1584] Add `NewWidget::new_with`. (@xStrom)
- [#1580] Fix `Split` bar area. (@xStrom)
- [#1583] Disable pointer scroll in `Portal` when constrained. (@xStrom)
- [#1564] Add `Sanitize` util trait. (@xStrom)
- [#1571] Make `WidgetId::next()` private and remove most uses. (@PoignardAzur)
- [#1568] Add fallback when creating ClipboardContext (@PoignardAzur)
- [#1559] Add runtime benchmark to Masonry (@PoignardAzur)
- [#1558] Add Masonry logo (@PoignardAzur)
- [#1529] Refactor `WidgetTag` code and add `WidgetTag::unique`. (@PoignardAzur)
- [#1526] Implement `Into<BrushRef>` for `BorderColor`. (@PoignardAzur)
- [#1513] Add `WidgetMut::id`. (@xStrom)
- [#1502] Add `swap_children` to collection widgets. (@xStrom)
- [#1494] Add efficient child replacement methods to widgets. (@xStrom)
- [#1454] Add test_property_set (@PoignardAzur)
- [#1449] Add root padding parameter to TestHarness (@PoignardAzur)
- [#1441] masonry: Use `ui-events` from `masonry_core` (@waywardmonkeys)


### Masonry and Xilem

- [#1892] Remove VariableLabel (@PoignardAzur)
- [#1890] Add widget timers to Masonry and use them for delayed UI behavior (@PoignardAzur)
- [#1870] Rename concept of Layer to Subwindow (@PoignardAzur)
- [#1842] feat(masonry): property stack mutations (@tonymushah)
- [#1826] feat: emit TextAction::Cancelled on Escape key press and expose on_escape callback for TextInput (@phamsongnewl)
- [#1796] Migrate VirtualScroll onto `understory_virtual_list` (@RagibHasin)
- [#1788] Migrate all logical pixel `Property` values to `Length`. (@xStrom)
- [#1787] Change widget local coordinates to logical pixels. (@xStrom)
- [#1764] Rename HasProperty to UsesProperty (@PoignardAzur)
- [#1742] Add a bunch of Debug impls (@PoignardAzur)
- [#1729] Move changed_properties from Masonry to Xilem (@PoignardAzur)
- [#1712] Refactor NewWidget constructors (@PoignardAzur)
- [#1708] Add Xilem view for `Svg`. (@xStrom)
- [#1709] Add Xilem view for `CollapsePanel`. (@xStrom)
- [#1691] Refactor properties to implement cascading (@PoignardAzur)
- [#1707] Add Xilem view for `Divider`. (@xStrom)
- [#1696] masonry: author paint with `imaging` `Painter` instead of `vello::Scene` (@waywardmonkeys)
- [#1662] Add radio buttons (@PoignardAzur)
- [#1667] Rename "Properties" to "PropertySet" (@PoignardAzur)
- [#1635] masonry: badges + badged overlays (@waywardmonkeys)
- [#1651] Refactor how Xilem handles async actions (@PoignardAzur)
- [#1655] Add `decorative` option for Images with no accessibility node (@PoignardAzur)
- [#1652] Implement From for all enum types on `Background` (@MSILycanthropy)
- [#1645] Implement `Clone` for `Properties`. (@xStrom)
- [#1636] Implement border and padding layout in Masonry Core. (@xStrom)
- [#1611] masonry: add Switch widget (@waywardmonkeys)
- [#1602] masonry: improve Split interaction + add playground example (@waywardmonkeys)
- [#1588] Move generic box properties to core. (@xStrom)
- [#1579] Remove pixel rounding from `Split`. (@xStrom)
- [#1578] Clean up `Split` widget. (@xStrom)
- [#1560] Add a new layout system. (@xStrom)
- [#1565] Move `Length` and `AsUnit` to `masonry_core`. (@xStrom)
- [#1519] Add Canvas widget (@Philipp-M)
- [#1534] Have Masonry import `kurbo::Axis`. (@PoignardAzur)
- [#1527] Add `Gap` property to `Flex` and `Grid` (@PoignardAzur)
- [#1528] Add alt-text to Image widget (@PoignardAzur)
- [#1510] Add `CollectionWidget` and implement it for collection widgets. (@xStrom)
- [#1504] Fix `TextInput` placeholder text alignment (@eliheuer)
- [#1497] Standardize widget child management methods. (@xStrom)
- [#1492] Create FocusedBorderColor property (@PoignardAzur)
- [#1493] Allow replacing children in all widgets. (@xStrom)
- [#1491] Remove duplicate flag updates. (@xStrom)
- [#1482] Add `Passthrough` widget and use it for Xilem `AnyView` (@PoignardAzur)
- [#1440] Resize observer, for getting an update when the size of a widget changes (@DJMcNab)


### Tree Arena

- [#1834] tree_arena: make the crate no_std + alloc (@goyox86)
- [#1754] Edit tree_arena code to better unify safe and unsafe version (@PoignardAzur)
- [#1468] tree_arena: Support reparenting of root nodes (@no-materials)

[Xilem v0.5.0]: https://crates.io/crates/xilem/0.5.0
[Masonry v0.5.0]: https://crates.io/crates/masonry/0.5.0

[#1895]: https://github.com/linebender/xilem/pull/1895
[#1894]: https://github.com/linebender/xilem/pull/1894
[#780]: https://github.com/linebender/xilem/pull/780
[#1440]: https://github.com/linebender/xilem/pull/1440
[#1441]: https://github.com/linebender/xilem/pull/1441
[#1443]: https://github.com/linebender/xilem/pull/1443
[#1444]: https://github.com/linebender/xilem/pull/1444
[#1448]: https://github.com/linebender/xilem/pull/1448
[#1449]: https://github.com/linebender/xilem/pull/1449
[#1450]: https://github.com/linebender/xilem/pull/1450
[#1452]: https://github.com/linebender/xilem/pull/1452
[#1453]: https://github.com/linebender/xilem/pull/1453
[#1454]: https://github.com/linebender/xilem/pull/1454
[#1455]: https://github.com/linebender/xilem/pull/1455
[#1456]: https://github.com/linebender/xilem/pull/1456
[#1457]: https://github.com/linebender/xilem/pull/1457
[#1458]: https://github.com/linebender/xilem/pull/1458
[#1459]: https://github.com/linebender/xilem/pull/1459
[#1460]: https://github.com/linebender/xilem/pull/1460
[#1461]: https://github.com/linebender/xilem/pull/1461
[#1464]: https://github.com/linebender/xilem/pull/1464
[#1465]: https://github.com/linebender/xilem/pull/1465
[#1466]: https://github.com/linebender/xilem/pull/1466
[#1467]: https://github.com/linebender/xilem/pull/1467
[#1468]: https://github.com/linebender/xilem/pull/1468
[#1469]: https://github.com/linebender/xilem/pull/1469
[#1470]: https://github.com/linebender/xilem/pull/1470
[#1471]: https://github.com/linebender/xilem/pull/1471
[#1472]: https://github.com/linebender/xilem/pull/1472
[#1473]: https://github.com/linebender/xilem/pull/1473
[#1475]: https://github.com/linebender/xilem/pull/1475
[#1476]: https://github.com/linebender/xilem/pull/1476
[#1477]: https://github.com/linebender/xilem/pull/1477
[#1479]: https://github.com/linebender/xilem/pull/1479
[#1482]: https://github.com/linebender/xilem/pull/1482
[#1483]: https://github.com/linebender/xilem/pull/1483
[#1484]: https://github.com/linebender/xilem/pull/1484
[#1486]: https://github.com/linebender/xilem/pull/1486
[#1488]: https://github.com/linebender/xilem/pull/1488
[#1490]: https://github.com/linebender/xilem/pull/1490
[#1491]: https://github.com/linebender/xilem/pull/1491
[#1492]: https://github.com/linebender/xilem/pull/1492
[#1493]: https://github.com/linebender/xilem/pull/1493
[#1494]: https://github.com/linebender/xilem/pull/1494
[#1495]: https://github.com/linebender/xilem/pull/1495
[#1496]: https://github.com/linebender/xilem/pull/1496
[#1497]: https://github.com/linebender/xilem/pull/1497
[#1499]: https://github.com/linebender/xilem/pull/1499
[#1500]: https://github.com/linebender/xilem/pull/1500
[#1501]: https://github.com/linebender/xilem/pull/1501
[#1502]: https://github.com/linebender/xilem/pull/1502
[#1503]: https://github.com/linebender/xilem/pull/1503
[#1504]: https://github.com/linebender/xilem/pull/1504
[#1505]: https://github.com/linebender/xilem/pull/1505
[#1507]: https://github.com/linebender/xilem/pull/1507
[#1509]: https://github.com/linebender/xilem/pull/1509
[#1510]: https://github.com/linebender/xilem/pull/1510
[#1513]: https://github.com/linebender/xilem/pull/1513
[#1514]: https://github.com/linebender/xilem/pull/1514
[#1515]: https://github.com/linebender/xilem/pull/1515
[#1516]: https://github.com/linebender/xilem/pull/1516
[#1519]: https://github.com/linebender/xilem/pull/1519
[#1520]: https://github.com/linebender/xilem/pull/1520
[#1523]: https://github.com/linebender/xilem/pull/1523
[#1525]: https://github.com/linebender/xilem/pull/1525
[#1526]: https://github.com/linebender/xilem/pull/1526
[#1527]: https://github.com/linebender/xilem/pull/1527
[#1528]: https://github.com/linebender/xilem/pull/1528
[#1529]: https://github.com/linebender/xilem/pull/1529
[#1531]: https://github.com/linebender/xilem/pull/1531
[#1532]: https://github.com/linebender/xilem/pull/1532
[#1533]: https://github.com/linebender/xilem/pull/1533
[#1534]: https://github.com/linebender/xilem/pull/1534
[#1536]: https://github.com/linebender/xilem/pull/1536
[#1537]: https://github.com/linebender/xilem/pull/1537
[#1539]: https://github.com/linebender/xilem/pull/1539
[#1540]: https://github.com/linebender/xilem/pull/1540
[#1541]: https://github.com/linebender/xilem/pull/1541
[#1542]: https://github.com/linebender/xilem/pull/1542
[#1543]: https://github.com/linebender/xilem/pull/1543
[#1544]: https://github.com/linebender/xilem/pull/1544
[#1545]: https://github.com/linebender/xilem/pull/1545
[#1546]: https://github.com/linebender/xilem/pull/1546
[#1547]: https://github.com/linebender/xilem/pull/1547
[#1548]: https://github.com/linebender/xilem/pull/1548
[#1550]: https://github.com/linebender/xilem/pull/1550
[#1551]: https://github.com/linebender/xilem/pull/1551
[#1552]: https://github.com/linebender/xilem/pull/1552
[#1558]: https://github.com/linebender/xilem/pull/1558
[#1559]: https://github.com/linebender/xilem/pull/1559
[#1560]: https://github.com/linebender/xilem/pull/1560
[#1561]: https://github.com/linebender/xilem/pull/1561
[#1563]: https://github.com/linebender/xilem/pull/1563
[#1564]: https://github.com/linebender/xilem/pull/1564
[#1565]: https://github.com/linebender/xilem/pull/1565
[#1566]: https://github.com/linebender/xilem/pull/1566
[#1567]: https://github.com/linebender/xilem/pull/1567
[#1568]: https://github.com/linebender/xilem/pull/1568
[#1569]: https://github.com/linebender/xilem/pull/1569
[#1570]: https://github.com/linebender/xilem/pull/1570
[#1571]: https://github.com/linebender/xilem/pull/1571
[#1572]: https://github.com/linebender/xilem/pull/1572
[#1574]: https://github.com/linebender/xilem/pull/1574
[#1575]: https://github.com/linebender/xilem/pull/1575
[#1576]: https://github.com/linebender/xilem/pull/1576
[#1577]: https://github.com/linebender/xilem/pull/1577
[#1578]: https://github.com/linebender/xilem/pull/1578
[#1579]: https://github.com/linebender/xilem/pull/1579
[#1580]: https://github.com/linebender/xilem/pull/1580
[#1582]: https://github.com/linebender/xilem/pull/1582
[#1583]: https://github.com/linebender/xilem/pull/1583
[#1584]: https://github.com/linebender/xilem/pull/1584
[#1585]: https://github.com/linebender/xilem/pull/1585
[#1586]: https://github.com/linebender/xilem/pull/1586
[#1587]: https://github.com/linebender/xilem/pull/1587
[#1588]: https://github.com/linebender/xilem/pull/1588
[#1589]: https://github.com/linebender/xilem/pull/1589
[#1590]: https://github.com/linebender/xilem/pull/1590
[#1591]: https://github.com/linebender/xilem/pull/1591
[#1593]: https://github.com/linebender/xilem/pull/1593
[#1594]: https://github.com/linebender/xilem/pull/1594
[#1595]: https://github.com/linebender/xilem/pull/1595
[#1596]: https://github.com/linebender/xilem/pull/1596
[#1597]: https://github.com/linebender/xilem/pull/1597
[#1599]: https://github.com/linebender/xilem/pull/1599
[#1600]: https://github.com/linebender/xilem/pull/1600
[#1601]: https://github.com/linebender/xilem/pull/1601
[#1602]: https://github.com/linebender/xilem/pull/1602
[#1604]: https://github.com/linebender/xilem/pull/1604
[#1605]: https://github.com/linebender/xilem/pull/1605
[#1606]: https://github.com/linebender/xilem/pull/1606
[#1607]: https://github.com/linebender/xilem/pull/1607
[#1608]: https://github.com/linebender/xilem/pull/1608
[#1609]: https://github.com/linebender/xilem/pull/1609
[#1611]: https://github.com/linebender/xilem/pull/1611
[#1612]: https://github.com/linebender/xilem/pull/1612
[#1615]: https://github.com/linebender/xilem/pull/1615
[#1616]: https://github.com/linebender/xilem/pull/1616
[#1617]: https://github.com/linebender/xilem/pull/1617
[#1618]: https://github.com/linebender/xilem/pull/1618
[#1619]: https://github.com/linebender/xilem/pull/1619
[#1621]: https://github.com/linebender/xilem/pull/1621
[#1622]: https://github.com/linebender/xilem/pull/1622
[#1623]: https://github.com/linebender/xilem/pull/1623
[#1624]: https://github.com/linebender/xilem/pull/1624
[#1625]: https://github.com/linebender/xilem/pull/1625
[#1628]: https://github.com/linebender/xilem/pull/1628
[#1630]: https://github.com/linebender/xilem/pull/1630
[#1631]: https://github.com/linebender/xilem/pull/1631
[#1632]: https://github.com/linebender/xilem/pull/1632
[#1633]: https://github.com/linebender/xilem/pull/1633
[#1634]: https://github.com/linebender/xilem/pull/1634
[#1635]: https://github.com/linebender/xilem/pull/1635
[#1636]: https://github.com/linebender/xilem/pull/1636
[#1637]: https://github.com/linebender/xilem/pull/1637
[#1641]: https://github.com/linebender/xilem/pull/1641
[#1642]: https://github.com/linebender/xilem/pull/1642
[#1643]: https://github.com/linebender/xilem/pull/1643
[#1644]: https://github.com/linebender/xilem/pull/1644
[#1645]: https://github.com/linebender/xilem/pull/1645
[#1647]: https://github.com/linebender/xilem/pull/1647
[#1648]: https://github.com/linebender/xilem/pull/1648
[#1650]: https://github.com/linebender/xilem/pull/1650
[#1651]: https://github.com/linebender/xilem/pull/1651
[#1652]: https://github.com/linebender/xilem/pull/1652
[#1653]: https://github.com/linebender/xilem/pull/1653
[#1654]: https://github.com/linebender/xilem/pull/1654
[#1655]: https://github.com/linebender/xilem/pull/1655
[#1658]: https://github.com/linebender/xilem/pull/1658
[#1659]: https://github.com/linebender/xilem/pull/1659
[#1660]: https://github.com/linebender/xilem/pull/1660
[#1661]: https://github.com/linebender/xilem/pull/1661
[#1662]: https://github.com/linebender/xilem/pull/1662
[#1663]: https://github.com/linebender/xilem/pull/1663
[#1664]: https://github.com/linebender/xilem/pull/1664
[#1665]: https://github.com/linebender/xilem/pull/1665
[#1666]: https://github.com/linebender/xilem/pull/1666
[#1667]: https://github.com/linebender/xilem/pull/1667
[#1668]: https://github.com/linebender/xilem/pull/1668
[#1670]: https://github.com/linebender/xilem/pull/1670
[#1671]: https://github.com/linebender/xilem/pull/1671
[#1672]: https://github.com/linebender/xilem/pull/1672
[#1673]: https://github.com/linebender/xilem/pull/1673
[#1674]: https://github.com/linebender/xilem/pull/1674
[#1675]: https://github.com/linebender/xilem/pull/1675
[#1676]: https://github.com/linebender/xilem/pull/1676
[#1677]: https://github.com/linebender/xilem/pull/1677
[#1678]: https://github.com/linebender/xilem/pull/1678
[#1680]: https://github.com/linebender/xilem/pull/1680
[#1682]: https://github.com/linebender/xilem/pull/1682
[#1683]: https://github.com/linebender/xilem/pull/1683
[#1684]: https://github.com/linebender/xilem/pull/1684
[#1686]: https://github.com/linebender/xilem/pull/1686
[#1688]: https://github.com/linebender/xilem/pull/1688
[#1689]: https://github.com/linebender/xilem/pull/1689
[#1690]: https://github.com/linebender/xilem/pull/1690
[#1691]: https://github.com/linebender/xilem/pull/1691
[#1693]: https://github.com/linebender/xilem/pull/1693
[#1694]: https://github.com/linebender/xilem/pull/1694
[#1695]: https://github.com/linebender/xilem/pull/1695
[#1696]: https://github.com/linebender/xilem/pull/1696
[#1697]: https://github.com/linebender/xilem/pull/1697
[#1699]: https://github.com/linebender/xilem/pull/1699
[#1702]: https://github.com/linebender/xilem/pull/1702
[#1703]: https://github.com/linebender/xilem/pull/1703
[#1704]: https://github.com/linebender/xilem/pull/1704
[#1705]: https://github.com/linebender/xilem/pull/1705
[#1706]: https://github.com/linebender/xilem/pull/1706
[#1707]: https://github.com/linebender/xilem/pull/1707
[#1708]: https://github.com/linebender/xilem/pull/1708
[#1709]: https://github.com/linebender/xilem/pull/1709
[#1711]: https://github.com/linebender/xilem/pull/1711
[#1712]: https://github.com/linebender/xilem/pull/1712
[#1714]: https://github.com/linebender/xilem/pull/1714
[#1719]: https://github.com/linebender/xilem/pull/1719
[#1720]: https://github.com/linebender/xilem/pull/1720
[#1722]: https://github.com/linebender/xilem/pull/1722
[#1724]: https://github.com/linebender/xilem/pull/1724
[#1725]: https://github.com/linebender/xilem/pull/1725
[#1726]: https://github.com/linebender/xilem/pull/1726
[#1727]: https://github.com/linebender/xilem/pull/1727
[#1729]: https://github.com/linebender/xilem/pull/1729
[#1730]: https://github.com/linebender/xilem/pull/1730
[#1731]: https://github.com/linebender/xilem/pull/1731
[#1732]: https://github.com/linebender/xilem/pull/1732
[#1736]: https://github.com/linebender/xilem/pull/1736
[#1737]: https://github.com/linebender/xilem/pull/1737
[#1739]: https://github.com/linebender/xilem/pull/1739
[#1740]: https://github.com/linebender/xilem/pull/1740
[#1741]: https://github.com/linebender/xilem/pull/1741
[#1742]: https://github.com/linebender/xilem/pull/1742
[#1743]: https://github.com/linebender/xilem/pull/1743
[#1744]: https://github.com/linebender/xilem/pull/1744
[#1745]: https://github.com/linebender/xilem/pull/1745
[#1746]: https://github.com/linebender/xilem/pull/1746
[#1748]: https://github.com/linebender/xilem/pull/1748
[#1749]: https://github.com/linebender/xilem/pull/1749
[#1750]: https://github.com/linebender/xilem/pull/1750
[#1751]: https://github.com/linebender/xilem/pull/1751
[#1752]: https://github.com/linebender/xilem/pull/1752
[#1753]: https://github.com/linebender/xilem/pull/1753
[#1754]: https://github.com/linebender/xilem/pull/1754
[#1757]: https://github.com/linebender/xilem/pull/1757
[#1760]: https://github.com/linebender/xilem/pull/1760
[#1761]: https://github.com/linebender/xilem/pull/1761
[#1762]: https://github.com/linebender/xilem/pull/1762
[#1763]: https://github.com/linebender/xilem/pull/1763
[#1764]: https://github.com/linebender/xilem/pull/1764
[#1769]: https://github.com/linebender/xilem/pull/1769
[#1770]: https://github.com/linebender/xilem/pull/1770
[#1771]: https://github.com/linebender/xilem/pull/1771
[#1772]: https://github.com/linebender/xilem/pull/1772
[#1773]: https://github.com/linebender/xilem/pull/1773
[#1775]: https://github.com/linebender/xilem/pull/1775
[#1776]: https://github.com/linebender/xilem/pull/1776
[#1782]: https://github.com/linebender/xilem/pull/1782
[#1783]: https://github.com/linebender/xilem/pull/1783
[#1787]: https://github.com/linebender/xilem/pull/1787
[#1788]: https://github.com/linebender/xilem/pull/1788
[#1789]: https://github.com/linebender/xilem/pull/1789
[#1791]: https://github.com/linebender/xilem/pull/1791
[#1794]: https://github.com/linebender/xilem/pull/1794
[#1796]: https://github.com/linebender/xilem/pull/1796
[#1798]: https://github.com/linebender/xilem/pull/1798
[#1799]: https://github.com/linebender/xilem/pull/1799
[#1801]: https://github.com/linebender/xilem/pull/1801
[#1802]: https://github.com/linebender/xilem/pull/1802
[#1804]: https://github.com/linebender/xilem/pull/1804
[#1805]: https://github.com/linebender/xilem/pull/1805
[#1806]: https://github.com/linebender/xilem/pull/1806
[#1807]: https://github.com/linebender/xilem/pull/1807
[#1808]: https://github.com/linebender/xilem/pull/1808
[#1809]: https://github.com/linebender/xilem/pull/1809
[#1810]: https://github.com/linebender/xilem/pull/1810
[#1811]: https://github.com/linebender/xilem/pull/1811
[#1813]: https://github.com/linebender/xilem/pull/1813
[#1814]: https://github.com/linebender/xilem/pull/1814
[#1815]: https://github.com/linebender/xilem/pull/1815
[#1816]: https://github.com/linebender/xilem/pull/1816
[#1817]: https://github.com/linebender/xilem/pull/1817
[#1820]: https://github.com/linebender/xilem/pull/1820
[#1821]: https://github.com/linebender/xilem/pull/1821
[#1822]: https://github.com/linebender/xilem/pull/1822
[#1825]: https://github.com/linebender/xilem/pull/1825
[#1826]: https://github.com/linebender/xilem/pull/1826
[#1827]: https://github.com/linebender/xilem/pull/1827
[#1830]: https://github.com/linebender/xilem/pull/1830
[#1831]: https://github.com/linebender/xilem/pull/1831
[#1832]: https://github.com/linebender/xilem/pull/1832
[#1834]: https://github.com/linebender/xilem/pull/1834
[#1837]: https://github.com/linebender/xilem/pull/1837
[#1838]: https://github.com/linebender/xilem/pull/1838
[#1839]: https://github.com/linebender/xilem/pull/1839
[#1842]: https://github.com/linebender/xilem/pull/1842
[#1843]: https://github.com/linebender/xilem/pull/1843
[#1844]: https://github.com/linebender/xilem/pull/1844
[#1847]: https://github.com/linebender/xilem/pull/1847
[#1850]: https://github.com/linebender/xilem/pull/1850
[#1851]: https://github.com/linebender/xilem/pull/1851
[#1853]: https://github.com/linebender/xilem/pull/1853
[#1854]: https://github.com/linebender/xilem/pull/1854
[#1856]: https://github.com/linebender/xilem/pull/1856
[#1857]: https://github.com/linebender/xilem/pull/1857
[#1858]: https://github.com/linebender/xilem/pull/1858
[#1859]: https://github.com/linebender/xilem/pull/1859
[#1860]: https://github.com/linebender/xilem/pull/1860
[#1861]: https://github.com/linebender/xilem/pull/1861
[#1862]: https://github.com/linebender/xilem/pull/1862
[#1865]: https://github.com/linebender/xilem/pull/1865
[#1866]: https://github.com/linebender/xilem/pull/1866
[#1868]: https://github.com/linebender/xilem/pull/1868
[#1869]: https://github.com/linebender/xilem/pull/1869
[#1870]: https://github.com/linebender/xilem/pull/1870
[#1871]: https://github.com/linebender/xilem/pull/1871
[#1872]: https://github.com/linebender/xilem/pull/1872
[#1873]: https://github.com/linebender/xilem/pull/1873
[#1877]: https://github.com/linebender/xilem/pull/1877
[#1880]: https://github.com/linebender/xilem/pull/1880
[#1881]: https://github.com/linebender/xilem/pull/1881
[#1882]: https://github.com/linebender/xilem/pull/1882
[#1883]: https://github.com/linebender/xilem/pull/1883
[#1884]: https://github.com/linebender/xilem/pull/1884
[#1885]: https://github.com/linebender/xilem/pull/1885
[#1888]: https://github.com/linebender/xilem/pull/1888
[#1889]: https://github.com/linebender/xilem/pull/1889
[#1890]: https://github.com/linebender/xilem/pull/1890
[#1891]: https://github.com/linebender/xilem/pull/1891
[#1892]: https://github.com/linebender/xilem/pull/1892
