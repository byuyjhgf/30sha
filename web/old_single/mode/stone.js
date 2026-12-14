import { lib, game, ui, get, ai, _status } from "noname";
const type = "mode";
var stone_default = () => {
  return {
    name: "stone",
    start() {
      "step 0";
      lib.init.css(lib.assetURL + "layout/mode/", "stone");
      _status.mode = "deck";
      game.initStone();
      var playback = localStorage.getItem(lib.configprefix + "playback");
      if (!playback && _status.mode == "deck") {
        var createCardDialog = function() {
          ui.deckBuilder = ui.create.div(".popup-container#deck-builder", function() {
            if (careerList.classList.contains("shown")) {
              careerList.classList.remove("shown");
              newDeck.classList.remove("active");
            } else if (!cardDialog.classList.contains("shown")) {
              this.classList.remove("shown");
              this.timeout = setTimeout(function() {
                ui.deckBuilder.remove();
              }, 500);
              ui.arena.style.top = "";
              ui.arena.style.transform = "";
              ui.arena.style.opacity = "";
              ui.system.style.opacity = "";
              ui.auto.show();
              ui.pause.show();
              ui.historybar.show();
            }
          });
          var clickNode = function() {
            cardDialog.classList.add("shown");
            controls.classList.add("shown");
            var name = "\u672A\u547D\u540D";
            for (var i3 = 1; ; i3++) {
              if (!lib.storage.deckList[name + i3]) {
                break;
              }
            }
            cardDialog.editing = {
              name: name + i3,
              content: {
                career: this.firstChild.dataset.career,
                deck: []
              }
            };
            rename.innerHTML = name + i3;
            newDeck.innerHTML = "\u786E\u8BA4\u7F16\u8F91";
            newDeck.classList.add("active");
            careerList.classList.remove("shown");
            listContainer.style.transform = "translateX(200px)";
            deckContainer.innerHTML = "";
            deckContainer.classList.add("shown");
            updateCardDialog();
          };
          var careerList = ui.create.div(".shadowed.career", ui.deckBuilder);
          for (var i2 = 0; i2 < lib.careerList.length; i2++) {
            var node = ui.create.div(careerList, clickNode);
            ui.create.div(".menubutton.round", node).dataset.career = lib.careerList[i2];
            ui.create.div(".text", lib.translate[lib.careerList[i2]], node);
          }
          var controls = ui.create.div(".controls", ui.deckBuilder);
          var cardCount = ui.create.div(".card-count", controls);
          ui.create.div(".menubutton.large", "\u5220\u9664", controls, function(e) {
            if (this.innerHTML == "\u5220\u9664") {
              this.innerHTML = "\u786E\u5B9A";
              var that = this;
              setTimeout(function() {
                that.innerHTML = "\u5220\u9664";
              }, 1e3);
            } else {
              cardDialog.classList.remove("shown");
              controls.classList.remove("shown");
              newDeck.innerHTML = "\u65B0\u5EFA\u5361\u7EC4";
              newDeck.classList.remove("active");
              var editing = cardDialog.editing;
              if (editing) {
                if (editing.origin) {
                  delete lib.storage.deckList[editing.origin];
                  for (var i3 = 0; i3 < listContainer.childElementCount; i3++) {
                    if (listContainer.childNodes[i3].name == editing.origin) {
                      listContainer.childNodes[i3].remove();
                      break;
                    }
                  }
                }
              }
              game.save("deckList", lib.storage.deckList);
              listContainer.style.transform = "";
              deckContainer.classList.remove("shown");
              updateCardDialog();
            }
            e.stopPropagation();
          });
          var rename = ui.create.div(".menubutton.large", "\u91CD\u547D\u540D", controls);
          rename.contentEditable = true;
          rename.onfocus = function() {
            var range = document.createRange();
            range.selectNodeContents(this);
            var sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
          };
          rename.onblur = function() {
            if (cardDialog.editing) {
              if (!lib.storage.deckList[this.innerHTML]) {
                cardDialog.editing.name = this.innerHTML;
              } else {
                this.innerHTML = cardDialog.editing.name;
              }
            }
            var sel = window.getSelection();
            sel.removeAllRanges();
          };
          rename.onkeydown = function(e) {
            if (e.key == "Enter") {
              e.preventDefault();
              e.stopPropagation();
              rename.blur();
            }
          };
          var removeLine = function() {
            rename.innerHTML = rename.innerHTML.replace(/\n|<br>/g, "");
          };
          var observer = new MutationObserver(removeLine);
          observer.observe(rename, { characterData: true, subtree: true });
          rename.addEventListener("keyup", removeLine);
          var cardDialog = ui.create.cardDialog(
            true,
            function(name) {
              if (lib.card[name].stonehidden) {
                return true;
              }
              var type2 = lib.card[name].type;
              return type2 != "stonecard" && type2 != "stonecharacter";
            },
            {
              seperate(list) {
                var nl = [], ns = [];
                var career = {};
                var careerspell = {};
                for (var i3 = 0; i3 < lib.careerList.length; i3++) {
                  career[lib.careerList[i3]] = [];
                  careerspell[lib.careerList[i3]] = [];
                }
                var result2 = {
                  list: {}
                };
                for (var i3 = 0; i3 < list.length; i3++) {
                  if (lib.card[list[i3][2]].type == "stonecard") {
                    if (lib.card[list[i3][2]].career && lib.careerList.includes(lib.card[list[i3][2]].career)) {
                      careerspell[lib.card[list[i3][2]].career].push(list[i3]);
                    } else {
                      ns.push(list[i3]);
                    }
                  } else {
                    if (lib.card[list[i3][2]].career && lib.careerList.includes(lib.card[list[i3][2]].career)) {
                      career[lib.card[list[i3][2]].career].push(list[i3]);
                    } else {
                      nl.push(list[i3]);
                    }
                  }
                }
                for (var i3 = 0; i3 < lib.careerList.length; i3++) {
                  result2.list[get.translation(lib.careerList[i3])] = careerspell[lib.careerList[i3]].concat(career[lib.careerList[i3]]);
                  result2["\u6CD5\u672F\xB7" + get.translation(lib.careerList[i3]) + "_link:" + lib.careerList[i3]] = careerspell[lib.careerList[i3]];
                  result2["\u968F\u4ECE\xB7" + get.translation(lib.careerList[i3]) + "_link:" + lib.careerList[i3]] = career[lib.careerList[i3]];
                }
                result2.list["\u4E2D\u7ACB"] = ns.concat(nl);
                result2["\u6CD5\u672F\xB7\u4E2D\u7ACB"] = ns;
                result2["\u968F\u4ECE\xB7\u4E2D\u7ACB"] = nl;
                return result2;
              }
            }
          );
          for (var i2 = 0; i2 < cardDialog.buttons.length; i2++) {
            if (cardDialog.buttons[i2].node.info.innerHTML.indexOf("\u968F\u4ECE") != -1) {
              var buttonName = cardDialog.buttons[i2].link[2];
              buttonName = buttonName.slice(0, buttonName.indexOf("_stonecharacter"));
              buttonName = lib.character[buttonName];
              cardDialog.buttons[i2].node.info.innerHTML = buttonName[5][1] + "/" + buttonName[2];
            }
            lib.setIntro(cardDialog.buttons[i2]);
          }
          var updateCardDialog = function(button) {
            if (!deckContainer.classList.contains("shown")) {
              for (var i3 = 0; i3 < cardDialog.buttons.length; i3++) {
                cardDialog.buttons[i3].classList.remove("unselectable");
              }
              for (var i3 = 0; i3 < cardDialog.content.childElementCount; i3++) {
                cardDialog.content.childNodes[i3].classList.remove("nodisplay");
              }
              return;
            }
            if (deckContainer.childElementCount >= 30) {
              for (var i3 = 0; i3 < cardDialog.buttons.length; i3++) {
                cardDialog.buttons[i3].classList.add("unselectable");
              }
            } else {
              var nummap = {};
              for (var i3 = 0; i3 < deckContainer.childElementCount; i3++) {
                var name = deckContainer.childNodes[i3].name;
                if (!nummap[name]) {
                  nummap[name] = 1;
                } else {
                  nummap[name]++;
                }
              }
              var list = [];
              for (var i3 in nummap) {
                if (nummap[i3] >= 2) {
                  list.push(i3);
                }
              }
              for (var i3 = 0; i3 < cardDialog.buttons.length; i3++) {
                if (list.includes(cardDialog.buttons[i3].link[2])) {
                  cardDialog.buttons[i3].classList.add("unselectable");
                } else {
                  cardDialog.buttons[i3].classList.remove("unselectable");
                }
              }
            }
            var career = cardDialog.editing.content.career;
            for (var i3 = 0; i3 < cardDialog.content.childElementCount; i3++) {
              var currentNode = cardDialog.content.childNodes[i3];
              if (currentNode.link) {
                if (currentNode.link == career) {
                  currentNode.classList.remove("nodisplay");
                  currentNode.nextSibling.classList.remove("nodisplay");
                } else {
                  currentNode.classList.add("nodisplay");
                  currentNode.nextSibling.classList.add("nodisplay");
                }
              }
            }
            cardCount.innerHTML = deckContainer.childElementCount + "/30";
          };
          var clickCard = function() {
            this.remove();
            updateCardDialog();
          };
          var clickButton = function() {
            if (!deckContainer.classList.contains("shown")) {
              return;
            }
            if (!this.classList.contains("unselectable")) {
              var card2 = ui.create.card(null, "noclick").init(this.link).listen(clickCard);
              deckContainer.insertBefore(card2, deckContainer.firstChild);
              updateCardDialog();
            }
          };
          for (var i2 = 0; i2 < cardDialog.buttons.length; i2++) {
            cardDialog.buttons[i2].listen(clickButton);
          }
          cardDialog.classList.add("fullheight");
          cardDialog.classList.add("scroll1");
          cardDialog.classList.add("scroll2");
          cardDialog.classList.add("fixed");
          cardDialog.listen(function(e) {
            e.stopPropagation();
          });
          ui.deckBuilder.appendChild(cardDialog);
          var deckList = ui.create.div(".shadowed.list", ui.deckBuilder, function(e) {
            e.stopPropagation();
            if (careerList.classList.contains("shown")) {
              careerList.classList.remove("shown");
              newDeck.classList.remove("active");
            }
          });
          var editDeck = function() {
            if (!cardDialog.classList.contains("shown")) {
              cardDialog.classList.add("shown");
              controls.classList.add("shown");
              var info2 = lib.storage.deckList[this.name];
              cardDialog.editing = {
                origin: this.name,
                name: this.name,
                content: {
                  career: info2.career,
                  deck: info2.deck
                }
              };
              rename.innerHTML = this.name;
              newDeck.innerHTML = "\u786E\u8BA4\u7F16\u8F91";
              newDeck.classList.add("active");
              careerList.classList.remove("shown");
              listContainer.style.transform = "translateX(200px)";
              deckContainer.innerHTML = "";
              for (var i3 = 0; i3 < info2.deck.length; i3++) {
                ui.create.card(deckContainer, "noclick").init(["", get.translation(lib.card[info2.deck[i3]].type), info2.deck[i3]]).listen(clickCard);
              }
              deckContainer.classList.add("shown");
              updateCardDialog();
            }
          };
          var newDeck = ui.create.div(".menubutton.large.create", "\u65B0\u5EFA\u5361\u7EC4", deckList, function(e) {
            if (this.innerHTML == "\u65B0\u5EFA\u5361\u7EC4") {
              this.classList.toggle("active");
              if (this.classList.contains("active")) {
                careerList.classList.add("shown");
              } else {
                careerList.classList.remove("shown");
              }
            } else {
              cardDialog.classList.remove("shown");
              controls.classList.remove("shown");
              this.innerHTML = "\u65B0\u5EFA\u5361\u7EC4";
              this.classList.remove("active");
              var editing = cardDialog.editing;
              if (editing) {
                editing.content.deck.length = 0;
                for (var i3 = 0; i3 < deckContainer.childElementCount; i3++) {
                  editing.content.deck.push(deckContainer.childNodes[i3].name);
                }
                editing.content.deck.sort(function(a, b) {
                  if (a > b) {
                    return 1;
                  }
                  if (a < b) {
                    return -1;
                  }
                  return 0;
                });
                if (editing.origin) {
                  for (var i3 = 0; i3 < listContainer.childElementCount; i3++) {
                    if (listContainer.childNodes[i3].name == editing.origin) {
                      listContainer.childNodes[i3].name = editing.name;
                      listContainer.childNodes[i3].firstChild.innerHTML = editing.name;
                      break;
                    }
                  }
                  delete lib.storage.deckList[editing.origin];
                } else if (!lib.storage.deckList[editing.name]) {
                  var deckitem2 = ui.create.div(".deckitem.shadowed", "<span>" + editing.name + "</span>", listContainer, editDeck);
                  ui.create.div(".menubutton.round", deckitem2).dataset.career = editing.content.career;
                  deckitem2.name = editing.name;
                }
                lib.storage.deckList[editing.name] = editing.content;
              }
              game.save("deckList", lib.storage.deckList);
              listContainer.style.transform = "";
              deckContainer.classList.remove("shown");
              updateCardDialog();
            }
            e.stopPropagation();
          });
          var listContainer = ui.create.div(".list-container", deckList);
          for (var i2 in lib.storage.deckList) {
            var deckitem = ui.create.div(".deckitem.shadowed", "<span>" + i2 + "</span>", listContainer, editDeck);
            ui.create.div(".menubutton.round", deckitem).dataset.career = lib.storage.deckList[i2].career;
            deckitem.name = i2;
          }
          var deckContainer = ui.create.div(".list-container.deck", deckList);
          if (ui.deckcontrol) {
            ui.deckcontrol.show();
            setTimeout(function() {
              if (ui.deckcontrol) {
                ui.deckcontrol.style.transition = "";
              }
            }, 500);
          }
        };
        ui.deckcontrol = ui.create.system(
          "\u5361\u7EC4\u7BA1\u7406",
          function() {
            if (this.classList.contains("hidden")) {
              return;
            }
            ui.arena.style.opacity = 0;
            ui.system.style.opacity = 0;
            ui.window.appendChild(ui.deckBuilder);
            if (ui.deckBuilder.timeout) {
              clearTimeout(ui.deckBuilder.timeout);
              delete ui.deckBuilder.timeout;
            }
            ui.refresh(ui.deckBuilder);
            ui.deckBuilder.classList.add("shown");
            ui.auto.hide();
            ui.pause.hide();
            ui.historybar.hide();
          },
          true
        );
        if (lib.onfree) {
          ui.deckcontrol.style.transition = "all 0.5s";
          ui.deckcontrol.hide();
          lib.onfree.push(createCardDialog);
        } else {
          createCardDialog();
        }
      }
      if (playback) {
        ui.create.me();
        ui.arena.style.display = "none";
        ui.system.style.display = "none";
        _status.playback = playback;
        localStorage.removeItem(lib.configprefix + "playback");
        var store = lib.db.transaction(["video"], "readwrite").objectStore("video");
        store.get(parseInt(playback)).onsuccess = function(e) {
          if (e.target.result) {
            game.playVideoContent(e.target.result.video);
          } else {
            alert("\u64AD\u653E\u5931\u8D25\uFF1A\u627E\u4E0D\u5230\u5F55\u50CF");
            game.reload();
          }
        };
        event.finish();
      } else {
        game.prepareArena(2);
      }
      ui.arena.classList.add("stone");
      "step 1";
      for (var i = 0; i < game.players.length; i++) {
        game.players[i].getId();
        game.players[i].classList.add("noidentity");
      }
      game.enemy = game.me.next;
      game.chooseCharacter();
      "step 2";
      if (_status.mode == "deck") {
        _status.deckButton = ui.create.system("\u5361\u7EC4", null, true);
        lib.setPopped(
          _status.deckButton,
          function() {
            var uiintro = ui.create.dialog("hidden");
            uiintro.listen(function(e) {
              e.stopPropagation();
            });
            uiintro.add('\u5269\u4F59 <span style="font-family:xinwei">' + game.me.deckCards.length);
            uiintro.addSmall([game.me.deckCards, "card"]);
            return uiintro;
          },
          220
        );
        if (get.config("skill_bar")) {
          _status.rageEnabled = true;
          ui.friendBar = ui.create.div(".skillbar.right.shadowed.playerbg", ui.arena);
          ui.enemyBar = ui.create.div(".skillbar.left.shadowed.playerbg", ui.arena);
          ui.create.div(".skillbarshadow", ui.friendBar);
          ui.create.div(".skillbarshadow", ui.enemyBar);
          ui.create.div(".skillbarfill", ui.friendBar);
          ui.create.div(".skillbarfill", ui.enemyBar);
          ui.friendBar.fillnode = ui.create.div(ui.friendBar.lastChild);
          ui.enemyBar.fillnode = ui.create.div(ui.enemyBar.lastChild);
          _status.friendRage = 0;
          _status.enemyRage = 0;
          lib.setIntro(ui.friendBar, null, true);
          lib.setIntro(ui.enemyBar, null, true);
        }
      }
      _status.friendCount = ui.create.system("", null, true);
      _status.enemyCount = ui.create.system("", null, true);
      game.updateStatusCount();
      lib.setPopped(_status.friendCount, function() {
        var uiintro = ui.create.dialog("hidden");
        if (_status.deadfriend.length) {
          uiintro.add("\u5DF2\u9635\u4EA1");
          uiintro.add([_status.deadfriend, "player"]);
        }
        uiintro.add("\u672A\u4E0A\u573A");
        if (_status.mylist.length) {
          uiintro.add([_status.mylist, "character"]);
        } else {
          uiintro.add("\uFF08\u65E0\uFF09");
        }
        return uiintro;
      });
      lib.setPopped(_status.enemyCount, function() {
        if (_status.deadenemy.length) {
          var uiintro = ui.create.dialog("hidden");
          uiintro.add("\u5DF2\u9635\u4EA1");
          uiintro.add([_status.deadenemy, "player"]);
          return uiintro;
        }
      });
      game.me.side = Math.random() < 0.5;
      game.enemy.side = !game.me.side;
      var players = get.players(lib.sort.position);
      var info = [];
      for (var i = 0; i < players.length; i++) {
        info.push({
          name: players[i].name1,
          name2: players[i].name2,
          count: players[i].actcount
        });
      }
      _status.videoInited = true, game.addVideo("init", null, info);
      event.trigger("gameStart");
      if (_status.mode == "deck") {
        game.gameDraw(game.me, 3);
        game.me.drawDeck(1, false);
        game.me.next.drawDeck(1, false);
      } else {
        game.gameDraw(game.me);
      }
      "step 3";
      game.me.chooseBool("\u662F\u5426\u7F6E\u6362\u624B\u724C\uFF1F");
      "step 4";
      if (result.bool) {
        var hs = game.me.getCards("h");
        for (var i = 0; i < hs.length; i++) {
          hs[i].discard(false);
        }
        if (_status.mode == "deck") {
          game.me.drawDeck(1, false);
          game.me.directgain(get.cards(3));
        } else {
          game.me.directgain(get.cards(4));
        }
      }
      "step 5";
      if (game.me.side) {
        game.stoneLoop(game.me);
      } else {
        game.stoneLoop(game.enemy);
      }
    },
    element: {
      content: {
        addFellowAuto() {
          "step 0";
          if (!player.canAddFellow()) {
            event.finish();
            return;
          }
          var name = event.fellowName;
          var added = false;
          var i;
          for (i = 0; i < player.actcharacterlist.length; i++) {
            if (player.actcharacterlist[i] === null) {
              added = true;
              break;
            }
          }
          var pos = i + 4;
          if (player != game.me) {
            pos += 4;
          }
          var fellow = game.addFellow(pos, name, "zoominanim");
          fellow.side = player.side;
          fellow.classList.add("turnedover");
          player.actcharacterlist[i] = fellow;
          event.source = fellow;
          var num = lib.character[name][5][1];
          if (num) {
            fellow.draw(num, false);
          }
          player.updateActCount();
          if (fellow.hasSkillTag("noPhaseDelay") || event.delay === false) {
            fellow.noPhaseDelay = true;
          }
          "step 1";
          event.trigger("fellow");
          event.result = event.source;
        }
      },
      stonecharacter: {
        type: "stonecharacter",
        fullimage: true,
        enable(event2, player2) {
          return player2.canAddFellow();
        },
        recastable(event2, player2) {
          return !player2.isMin() && !player2.canAddFellow();
        },
        notarget: true,
        content() {
          "step 0";
          var name = card.name.slice(0, card.name.indexOf("_stonecharacter"));
          var added = false;
          var i;
          for (i = 0; i < player.actcharacterlist.length; i++) {
            if (player.actcharacterlist[i] === null) {
              added = true;
              break;
            }
          }
          var pos = i + 4;
          if (player != game.me) {
            pos += 4;
          }
          var fellow = game.addFellow(pos, name);
          fellow.side = player.side;
          fellow.classList.add("turnedover");
          player.actcharacterlist[i] = fellow;
          fellow.$gain2(card);
          event.source = fellow;
          var num = lib.character[name][5][1];
          if (num) {
            fellow.draw(num, false);
          }
          player.updateActCount();
          if (fellow.hasSkillTag("noPhaseDelay")) {
            fellow.noPhaseDelay = true;
          }
          "step 1";
          event.trigger("fellow");
        },
        ai: {
          order: 8.5,
          useful: [5.5, 1],
          result: {
            player: 1
          }
        }
      },
      player: {
        init(player2) {
          if (!player2.isMin() || player2.forcemin) {
            if (!player2.node.actcount) {
              player2.node.actcount = ui.create.div(".actcount.hp", player2);
            }
            if (typeof player2.actcount !== "number") {
              player2.actcount = 0;
            }
            player2.actused = 0;
            if (!player2.actcharacterlist) {
              player2.actcharacterlist = [];
            }
            player2.updateActCount();
          }
        },
        changeRage(num) {
          if (_status.mode != "deck") {
            return;
          }
          if (!_status.rageEnabled) {
            return;
          }
          var popup = null;
          if (this.side == game.me.side) {
            if (_status.friendRage < 100) {
              popup = ui.friendBar;
            }
            _status.friendRage += num;
            if (_status.friendRage < 0) {
              _status.friendRage = 0;
            }
            if (_status.friendRage >= 100) {
              _status.friendRage = 100;
              ui.friendBar.fillnode.style.top = "-50%";
              ui.friendBar.classList.add("full");
            } else {
              ui.friendBar.fillnode.style.top = 100 - _status.friendRage + "%";
              ui.friendBar.classList.remove("full");
            }
          } else {
            if (_status.enemyRage < 100) {
              popup = ui.enemyBar;
            }
            _status.enemyRage += num;
            if (_status.enemyRage < 0) {
              _status.enemyRage = 0;
            }
            if (_status.enemyRage >= 100) {
              _status.enemyRage = 100;
              ui.enemyBar.fillnode.style.top = "-50%";
              ui.enemyBar.classList.add("full");
            } else {
              ui.enemyBar.fillnode.style.top = 100 - _status.enemyRage + "%";
              ui.enemyBar.classList.remove("full");
            }
          }
          if (num > 0 && popup) {
            var node = ui.create.div(".skillbartext", num.toString(), popup);
            ui.refresh(node);
            node.style.opacity = 1;
            setTimeout(function() {
              node.delete();
            }, 700);
          }
        },
        drawDeck(num, log) {
          if (!num) {
            num = 1;
          }
          var cards = this.getDeckCards(num);
          if (log == false) {
            this.directgain(cards);
          } else if (log == true) {
            this.directgain(cards);
            game.log(this, "\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E86" + get.cnNumber(num) + "\u5F20\u724C");
          } else {
            this.gain(cards, "draw");
            game.log(this, "\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E86" + get.cnNumber(num) + "\u5F20\u724C");
          }
          return cards;
        },
        updateActCount(used, countx, current) {
          if (_status.video) {
            this.actcount = countx || 2;
          } else {
            game.addVideo("updateActCount", this, [used, this.actcount, this.getActCount()]);
          }
          var maxcount, overflow2;
          if (game.layout == "default" || used == "outphase" || _status.currentPhase != this) {
            maxcount = this.actcount;
          } else {
            if (_status.video) {
              maxcount = this.actcount - (current || 0);
            } else {
              maxcount = this.actcount - this.getActCount();
            }
            if (this.actcount > maxcount) {
              maxcount = this.actcount;
            }
            if (maxcount > 12) {
              maxcount = this.actcount + 1;
              this.node.actcount.classList.add("overflow2");
            } else {
              this.node.actcount.classList.remove("overflow2");
            }
          }
          for (var i = 0; i < 12; i++) {
            if (maxcount > this.node.actcount.childElementCount) {
              ui.create.div(this.node.actcount);
            } else if (maxcount < this.node.actcount.childElementCount) {
              this.node.actcount.lastChild.remove();
            } else {
              break;
            }
          }
          if (used !== false) {
            var count;
            if (_status.video) {
              count = this.actcount - (current || 0);
            } else {
              count = this.actcount - this.getActCount();
            }
            for (var i = 0; i < this.node.actcount.childElementCount; i++) {
              if (i < count) {
                this.node.actcount.childNodes[i].classList.remove("lost");
                if (i >= this.actcount) {
                  this.node.actcount.childNodes[i].classList.add("overflow");
                } else {
                  this.node.actcount.childNodes[i].classList.remove("overflow");
                }
              } else {
                this.node.actcount.childNodes[i].classList.add("lost");
                this.node.actcount.childNodes[i].classList.remove("overflow");
              }
            }
          }
        },
        getAct() {
          return this.actcount - this.getActCount();
        },
        hasFellowSkill(skill, exclude) {
          for (var i = 0; i < game.players.length; i++) {
            if (exclude && game.players[i] == this) {
              continue;
            }
            if (game.players[i].hasSkill(skill) && game.players[i].side == this.side) {
              return true;
            }
          }
          return false;
        },
        countFellowSkill(skill, exclude) {
          var num = 0;
          for (var i = 0; i < game.players.length; i++) {
            if (exclude && game.players[i] == this) {
              continue;
            }
            if (game.players[i].hasSkill(skill) && game.players[i].side == this.side) {
              num++;
            }
          }
          return num;
        },
        canAddFellow() {
          if (!this.actcharacterlist) {
            return false;
          }
          if (this.actcharacterlist.length < 4) {
            return true;
          }
          for (var i = 0; i < this.actcharacterlist.length; i++) {
            if (this.actcharacterlist[i] === null) {
              return true;
            }
          }
          return false;
        },
        getDeckCards(num) {
          if (typeof num != "number") {
            num = 1;
          }
          if (!this.deckCards) {
            return get.cards(num);
          }
          var player2 = this;
          for (var i = 0; i < 5; i++) {
            if (player2.deckCards.length < num) {
              get.deck(player2, player2.deck);
            } else {
              break;
            }
          }
          var list = [];
          for (var i = 0; i < num; i++) {
            list.push(player2.deckCards.randomRemove());
          }
          return list;
        },
        getActCount() {
          return this.countUsed() + (this.actused || 0);
        },
        getLeader() {
          return this.side == game.me.side ? game.me : game.enemy;
        },
        getEnemy() {
          return this.side != game.me.side ? game.me : game.enemy;
        },
        hasFellow() {
          if (!this.actcharacterlist) {
            return false;
          }
          for (var i = 0; i < this.actcharacterlist.length; i++) {
            if (this.actcharacterlist[i]) {
              return true;
            }
          }
          return false;
        },
        getFellow(enemy) {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin()) {
              if (enemy) {
                if (game.players[i].side != this.side) {
                  list.push(game.players[i]);
                }
              } else {
                if (game.players[i].side == this.side) {
                  list.push(game.players[i]);
                }
              }
            }
          }
          return list;
        },
        countFellow() {
          if (!this.actcharacterlist) {
            return 0;
          }
          var num = 0;
          for (var i = 0; i < this.actcharacterlist.length; i++) {
            if (this.actcharacterlist[i]) {
              num++;
            }
          }
          return num;
        },
        addFellow(fellow) {
          if (!this.actcharacterlist) {
            return this;
          }
          var i;
          for (i = 0; i < this.actcharacterlist.length; i++) {
            if (this.actcharacterlist[i] === null) {
              break;
            }
          }
          this.actcharacterlist[i] = fellow;
          game.addVideo("stonePosition", null, [fellow.dataset.position, i + 4 + (this == game.me ? 0 : 4)]);
          fellow.dataset.position = i + 4 + (this == game.me ? 0 : 4);
          return this;
        },
        addFellowAuto(name, delay) {
          var next = game.createEvent("addFellowAuto");
          next.player = this;
          next.fellowName = name;
          if (typeof delay == "boolean") {
            next.delay = delay;
          }
          next.setContent("addFellowAuto");
        },
        removeFellow(fellow) {
          if (!this.actcharacterlist) {
            return this;
          }
          var index = this.actcharacterlist.indexOf(fellow);
          if (index >= 0) {
            this.actcharacterlist[index] = null;
          }
          return this;
        },
        dieAfter(source) {
          var dead = this;
          if (game.me.isDead()) {
            if (!_status.mylist.length) {
              _status.friendCount.innerHTML = "\u53CB\u519B: " + get.cnNumber(0);
              game.over(false);
            }
          } else if (game.enemy.isDead()) {
            if (!_status.enemylist.length) {
              _status.enemyCount.innerHTML = "\u654C\u519B: " + get.cnNumber(0);
              game.over(true);
            }
          }
        },
        dieAfter2(source) {
          var dead = this;
          if (game.me.isDead()) {
            if (!_status.mylist.length) {
              _status.friendCount.innerHTML = "\u53CB\u519B: " + get.cnNumber(0);
              game.over(false);
            } else {
              game.pause();
              _status.deadfriend.push(this);
              game.additionaldead.push(this);
              setTimeout(function() {
                var player2 = ui.create.player();
                player2.getId();
                player2.classList.add("noidentity");
                player2.dataset.position = dead.dataset.position;
                player2.side = dead.side;
                player2.actcharacterlist = dead.actcharacterlist;
                player2.addTempClass("replaceme");
                player2.actcount = game.enemy.actcount;
                player2.actcount = dead.actcount;
                if (_status.double_character) {
                  player2.init(_status.mylist.shift(), _status.mylist.shift());
                } else {
                  player2.init(_status.mylist.shift());
                }
                player2.maxHp++;
                player2.hp++;
                if (_status.mode == "deck") {
                  get.deck(player2, _status.deck.shift());
                }
                game.players.push(player2);
                ui.arena.appendChild(player2);
                game.addVideo("stoneSwap", null, {
                  name: player2.name1,
                  name2: player2.name2,
                  position: player2.dataset.position,
                  actcount: player2.actcount,
                  me: true
                });
                game.swapControl(player2);
                game.arrangePlayers();
                if (_status.mode == "deck") {
                  var nd = game.enemy.countFellow();
                  if (nd) {
                    player2.draw(3 + nd, { drawDeck: nd }, false);
                  } else {
                    player2.draw(3, false);
                  }
                } else {
                  player2.draw(3 + game.enemy.countFellow(), false);
                }
                game.resume();
                game.updateStatusCount();
              }, lib.config.duration);
            }
          } else if (game.enemy.isDead()) {
            if (!_status.enemylist.length) {
              _status.enemyCount.innerHTML = "\u654C\u519B: " + get.cnNumber(0);
              game.over(true);
            } else {
              game.pause();
              _status.deadenemy.push(this);
              game.additionaldead.push(this);
              setTimeout(function() {
                var player2 = ui.create.player();
                player2.getId();
                player2.classList.add("noidentity");
                player2.dataset.position = dead.dataset.position;
                player2.side = dead.side;
                player2.actcharacterlist = dead.actcharacterlist;
                player2.addTempClass("replaceenemy");
                player2.actcount = dead.actcount;
                if (_status.double_character) {
                  player2.init(_status.enemylist.shift(), _status.enemylist.shift());
                } else {
                  player2.init(_status.enemylist.shift());
                }
                player2.maxHp++;
                player2.hp++;
                if (_status.mode == "deck") {
                  get.deck(player2, "random");
                }
                game.players.push(player2);
                game.enemy = player2;
                ui.arena.appendChild(player2);
                game.addVideo("stoneSwap", null, {
                  name: player2.name1,
                  name2: player2.name2,
                  position: player2.dataset.position,
                  actcount: player2.actcount
                });
                game.arrangePlayers();
                if (_status.mode == "deck") {
                  var nd = game.me.countFellow();
                  if (nd) {
                    player2.draw(3 + nd, { drawDeck: nd }, false);
                  } else {
                    player2.draw(3, false);
                  }
                } else {
                  player2.draw(3 + game.me.countFellow(), false);
                }
                game.resume();
                game.updateStatusCount();
              }, lib.config.duration);
            }
          }
          if (source && source.side != this.side && !source.isMin()) {
            if (_status.mode == "deck") {
              source.drawDeck();
            } else {
              source.draw();
            }
            source.actused--;
            source.updateActCount();
          }
          game.dead.remove(this);
          game.arrangePlayers();
          this.getLeader().removeFellow(this);
          setTimeout(function() {
            dead.delete();
          }, 500);
        }
      }
    },
    beastList: ["stone_misha", "stone_leiouke", "stone_huofu", "stone_caoyuanshi", "stone_jiewangzhu", "stone_huangjialeixiang", "stone_damoshatuo", "stone_tujiu", "stone_senlinlang", "stone_fennuxiaoji", "stone_juxingchanchu", "stone_yanjingshe", "stone_yuanhou"],
    cardPack: {
      mode_stone: ["spell_xiaoshi", "spell_chenmo", "spell_morizaihuo", "spell_shengerpingdeng", "spell_jingshenkongzhi", "spell_anyingkuangluan", "spell_binghuan", "spell_yanmie", "spell_zhiliaozhichu", "spell_wangzhezhufu", "spell_diyulieyan", "spell_zhiliaoshui", "spell_hanbingjian", "spell_huoqiushu", "spell_bianxingshu", "spell_aoshuzhihui", "spell_baofengxue", "spell_lieyanfengbao", "spell_shandianfengbao", "spell_chazhuangshandian", "spell_yaoshu", "spell_shixue", "spell_lianhuanbaolie", "spell_yexinglanghun", "spell_fuchouzhinu", "spell_liliangzhufu", "spell_fennuzhichui", "spell_fengxian", "spell_zuozhandongyuan", "spell_shengliaoshu", "spell_cigu", "spell_modaoyou", "spell_jianrenluanwu", "spell_daoshan", "spell_cisha", "spell_sijidaifa", "spell_huotigenxu", "spell_wuyashenxiang", "spell_ziranzhili", "spell_yemanpaoxiao", "spell_hengsao", "spell_yexingchengzhang", "spell_xishengqiyue", "spell_zuzhou", "spell_xiaoguibaopo", "spell_emozhinu", "spell_anyinglieyan", "spell_liliangdaijia", "spell_shenshengxinxing", "spell_shengguangzhadan", "spell_maizang", "spell_xinlingshijie", "spell_naluzhiguang", "spell_zhiliaozhihuan", "spell_nuxi", "spell_dunpaimengji", "spell_zhansha", "spell_nuhuozhongshao", "spell_xuanfengzhan", "spell_juemingluandou", "spell_lierenyinji", "spell_kuaisusheji", "spell_guanmenfanggou", "spell_zhaohuanchongwu", "spell_zidanshangtang", "spell_duochongsheji", "spell_xianzuzhihun", "spell_xianzuzhaohuan", "spell_fengnu", "spell_shihuawuqi", "spell_xianzuzhishi", "spell_rongyanbaolie", "spell_laojiuhuoba", "spell_chirehuoba", "spell_aoshufeidan", "spell_canying", "spell_yanbaoshu", "spell_hanbingpingzhang", "spell_jingxiang", "spell_mengun", "spell_jipao", "spell_beici", "spell_weijisifu", "spell_zhumo", "spell_anzhongpohuai", "spell_piaoqie", "spell_conglinzhihun", "spell_heiandiyu", "spell_fugen", "spell_xingchenzhuiluo", "spell_fennu", "spell_ziyang", "spell_shalumingling", "spell_tianjiangzhuqun", "spell_tanxianmao", "spell_dubiao", "spell_qiangfengsheji", "spell_zhuizongshu", "spell_zhenyanshu", "spell_enzeshu", "spell_anyingxingtai", "spell_kuaisuzhiliao", "spell_kongxinshu", "spell_xinlinghanbao", "spell_jinyingduijue", "spell_zhihuizhufu", "spell_shenshengfennu", "spell_yongshizhufu", "spell_shenpan", "spell_zhengqianghaosheng", "spell_zhongnian", "spell_fuchoudaji", "spell_yingyongdaji", "spell_zhandounuhuo", "spell_chongfeng", "spell_kuangbao", "spell_linghunhongxi", "spell_siwangchanrao", "spell_emozhixin", "spell_fushishu", "spell_ansezhadan", "spell_heianqiyue"]
    },
    characterPack: {
      mode_stone: {
        stone_tutengyongshi: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["shaman_jili"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 2, "shaman"]
        },
        stone_xuejuren: {
          sex: "male",
          group: "wei",
          hp: 2,
          skills: ["shaman_xueju"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 1, "shaman"]
        },
        stone_tuyuansu: {
          sex: "male",
          group: "qun",
          hp: 5,
          skills: ["lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 4, "shaman"]
        },
        stone_huoyuansu: {
          sex: "male",
          group: "shu",
          hp: 3,
          skills: ["shaman_huoxi"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 3, "shaman"]
        },
        stone_fachao: {
          sex: "male",
          group: "wei",
          hp: 3,
          skills: ["shaman_tuteng", "shaman_fachao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 0, "shaman"]
        },
        stone_huoshe: {
          sex: "male",
          group: "shu",
          hp: 3,
          skills: ["shaman_tuteng", "shaman_huoshe"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 0, "shaman"]
        },
        stone_huoli: {
          sex: "male",
          group: "wei",
          hp: 3,
          skills: ["shaman_tuteng", "shaman_huoli"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 0, "shaman"]
        },
        stone_huoyanweishi: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["shaman_zhuhuo"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 1, "shaman"]
        },
        stone_tutengshi: {
          sex: "female",
          group: "wei",
          hp: 2,
          skills: ["shaman_peiyu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 3, "shaman"]
        },
        stone_shachuisaman: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["shaman_fengnu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 4, "shaman"]
        },
        stone_wanshiyuansu: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["shaman_zoushi"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1, "shaman"]
        },
        stone_shalinxingzhe: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["shaman_anhun"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 2, "shaman"]
        },
        stone_kuangyedoushi: {
          sex: "male",
          group: "wu",
          hp: 3,
          skills: ["druid_nuhuo"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 2, "druid"]
        },
        stone_conglinshouwei: {
          sex: "male",
          group: "wu",
          hp: 3,
          skills: ["druid_huwei"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 2, "druid"]
        },
        stone_baohuzhishu: {
          sex: "male",
          group: "qun",
          hp: 6,
          skills: ["lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [6, 4, "druid"]
        },
        stone_liebao: {
          sex: "male",
          group: "wei",
          hp: 3,
          skills: ["stone_chongfeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 2, "druid"]
        },
        stone_zongxiong: {
          sex: "male",
          group: "shu",
          hp: 4,
          skills: ["lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 2, "druid"]
        },
        stone_baoqishi: {
          sex: "female",
          group: "wei",
          hp: 2,
          skills: ["druid_chengzhang"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2, "druid"]
        },
        stone_renyaqishi: {
          sex: "female",
          group: "wei",
          hp: 1,
          skills: ["druid_renya"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 1, "druid"]
        },
        stone_huangyeqishi: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["druid_chicheng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 2, "druid"]
        },
        stone_huoshanxiemu: {
          sex: "male",
          group: "wei",
          hp: 3,
          skills: ["druid_juhuo", "lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 6, "druid"]
        },
        stone_conglinxiaoshou: {
          sex: "male",
          group: "wei",
          hp: 3,
          skills: ["druid_yuehuo"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 4, "druid"]
        },
        stone_lindishuyao: {
          sex: "female",
          group: "wei",
          hp: 3,
          skills: ["druid_yeyou"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 3, "druid"]
        },
        stone_xunmenglong: {
          sex: "male",
          group: "wei",
          hp: 2,
          skills: ["druid_qicheng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 3, "druid"]
        },
        stone_caoyuanshi: {
          sex: "male",
          group: "qun",
          hp: 5,
          skills: ["hunter_nuhou"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 2, "hunter"]
        },
        stone_leiouke: {
          sex: "male",
          group: "shu",
          hp: 2,
          skills: ["hunter_zhanhuo"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1, "hunter"]
        },
        stone_huofu: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["stone_chongfeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 4, "hunter"]
        },
        stone_misha: {
          sex: "male",
          group: "shu",
          hp: 3,
          skills: ["lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 3, "hunter"]
        },
        stone_jiewangzhu: {
          sex: "male",
          group: "wu",
          hp: 1,
          skills: ["hunter_jiewang"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2, "hunter"]
        },
        stone_xunshoushi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["hunter_xunshou"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 3, "hunter"]
        },
        stone_senlinlang: {
          sex: "male",
          group: "qun",
          hp: 1,
          skills: ["hunter_qunxi"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2, "hunter"]
        },
        stone_tujiu: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["hunter_mishi"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 2, "hunter"]
        },
        stone_muyangren: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["hunter_muyang"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 3, "hunter"]
        },
        stone_jujishou: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["hunter_juji"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2, "hunter"]
        },
        stone_damoshatuo: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["hunter_dusha"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 3, "hunter"]
        },
        stone_huangjialeixiang: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["hunter_chuanlin"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 3, "hunter"]
        },
        stone_shuiyuansu: {
          sex: "male",
          group: "wei",
          hp: 4,
          skills: ["mage_bingdong"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 2, "mage"]
        },
        stone_wushixuetu: {
          sex: "female",
          group: "wu",
          hp: 1,
          skills: ["mage_zhufa"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2, "mage"]
        },
        stone_huoyao: {
          sex: "male",
          group: "shu",
          hp: 3,
          skills: ["mage_lieyan"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1, "mage"]
        },
        stone_falifulong: {
          sex: "male",
          group: "shu",
          hp: 2,
          skills: ["mage_tunfa"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 1, "mage"]
        },
        stone_yingxiongzhihun: {
          sex: "male",
          group: "wei",
          hp: 1,
          skills: ["mage_minghuo"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2, "mage"]
        },
        stone_shifazhe: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["mage_shifa"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 3, "mage"]
        },
        stone_aoshushi: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["mage_aoshu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 2, "mage"]
        },
        stone_faqishi: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["mage_jili"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 2, "mage"]
        },
        stone_fuhuokaijia: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["mage_gushou"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 3, "mage"]
        },
        stone_kaodalalong: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["mage_yufa"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 4, "mage"]
        },
        stone_yanshushi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["mage_yanshu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 4, "mage"]
        },
        stone_xulingwushi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["mage_pingxu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 3, "mage"]
        },
        stone_hudunren: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["paladin_hudun"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2, "paladin"]
        },
        stone_junxuguan: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["paladin_buji"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 1, "paladin"]
        },
        stone_yurenqishi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["paladin_zhaochao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 2, "paladin"]
        },
        stone_chidunweishi: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["paladin_chidun"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 2, "paladin"]
        },
        stone_liewangshouwei: {
          sex: "male",
          group: "qun",
          hp: 5,
          skills: ["paladin_shouwei"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 2, "paladin"]
        },
        stone_longwangpeiou: {
          sex: "female",
          group: "qun",
          hp: 4,
          skills: ["paladin_zhaohuan"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 4, "paladin"]
        },
        stone_baoweizhe: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["paladin_baowei"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 1, "paladin"]
        },
        stone_guiqishi: {
          sex: "male",
          group: "qun",
          hp: 5,
          skills: ["paladin_tuxi"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 4, "paladin"]
        },
        stone_shenmiqishou: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["paladin_miying"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 4, "paladin"]
        },
        stone_shixiangweishi: {
          sex: "female",
          group: "qun",
          hp: 3,
          skills: ["paladin_huashi"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 3, "paladin"]
        },
        stone_xuefanzhanshi: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["paladin_jinghua"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 4, "paladin"]
        },
        stone_xunmashi: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["paladin_moma"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 2, "paladin"]
        },
        stone_lieyanxiaogui: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["warlock_nonghuo"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 4, "warlock"]
        },
        stone_xiaoguishouling: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["warlock_zhaogui"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1, "warlock"]
        },
        stone_xiaogui: {
          sex: "male",
          group: "qun",
          hp: 1,
          skills: [],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [1, 1]
        },
        stone_kongjuzhanma: {
          sex: "male",
          group: "qun",
          hp: 1,
          skills: ["warlock_yongsheng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1, "warlock"]
        },
        stone_morishouwei: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["stone_chongfeng", "warlock_zaihuo"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 4, "warlock"]
        },
        stone_xukongxingzhe: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 1, "warlock"]
        },
        stone_diyuhuo: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["warlock_yuhuo"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 4, "warlock"]
        },
        stone_diyuhuox: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: [],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 2, "warlock"]
        },
        stone_heishitanfan: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["warlock_anyu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2, "warlock"]
        },
        stone_zhaohuanzhe: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["warlock_zhaohuan"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 2, "warlock"]
        },
        stone_meimo: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["warlock_huanmeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 3, "warlock"]
        },
        stone_tongkunvwang: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["warlock_tongku"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 1, "warlock"]
        },
        stone_xukongkongmo: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["warlock_tunshi"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 3, "warlock"]
        },
        stone_fukongmoyan: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["warlock_shijie"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 4, "warlock"]
        },
        stone_zhihuiguan: {
          sex: "female",
          group: "qun",
          hp: 2,
          skills: ["warrior_tongling"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 2, "warrior"]
        },
        stone_kuangzhanshi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["warrior_baoluan"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1, "warrior"]
        },
        stone_zhujiashi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["warrior_zhujia"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 1, "warrior"]
        },
        stone_jiangong: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["warrior_jiangong"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2, "warrior"]
        },
        stone_chidunshinv: {
          sex: "female",
          group: "qun",
          hp: 4,
          skills: ["warrior_tidun"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 4, "warrior"]
        },
        stone_yuanhou: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 3, "warrior"]
        },
        stone_heiyaoyaoshou: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["warrior_heiyao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 4, "warrior"]
        },
        stone_honglongyongshi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["warrior_fenyong"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 3, "warrior"]
        },
        stone_peilianshi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["lschaofeng", "warrior_peilian"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2, "warrior"]
        },
        stone_jingyingweishi: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["stone_chongfeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 3, "warrior"]
        },
        stone_mengmaren: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["warrior_chuanci"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 4, "warrior"]
        },
        stone_zhifuzhe: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["warrior_zhifu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1, "warrior"]
        },
        stone_daomufeizei: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["rogue_xunbao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 3, "rogue"]
        },
        stone_qiezei: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["rogue_touqie"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2, "rogue"]
        },
        stone_heitieairen: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["rogue_qiancang"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 3, "rogue"]
        },
        stone_tegong: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["rogue_touxi"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 3, "rogue"]
        },
        stone_haidaotoumu: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["rogue_zhaomu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2, "rogue"]
        },
        stone_haidao: {
          sex: "male",
          group: "qun",
          hp: 1,
          skills: [],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [1, 2, "rogue"]
        },
        stone_cike: {
          sex: "male",
          group: "qun",
          hp: 1,
          skills: ["rogue_cisha", "stone_qianxing"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 1, "rogue"]
        },
        stone_duyanhaidao: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["rogue_duxing"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 4, "rogue"]
        },
        stone_gangtiewushi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["rogue_shoudao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 2, "rogue"]
        },
        stone_lifaji: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["rogue_lifa"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2, "rogue"]
        },
        stone_shihualong: {
          sex: "male",
          group: "qun",
          hp: 1,
          skills: ["rogue_fusheng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 2, "rogue"]
        },
        stone_xiushuihaidao: {
          sex: "male",
          group: "qun",
          hp: 1,
          skills: ["rogue_jielue"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2, "rogue"]
        },
        stone_zousishangfan: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["rogue_jiaoyi"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 3, "rogue"]
        },
        stone_beijunmushi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["priest_shengliao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 1, "priest"]
        },
        stone_guanliyuan: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["priest_faxian"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 1, "priest"]
        },
        stone_linghunjisi: {
          sex: "female",
          group: "qun",
          hp: 4,
          skills: ["priest_hunwu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 2, "priest"]
        },
        stone_heianjiaotu: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["priest_zhufu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 2, "priest"]
        },
        stone_guangyaozhizi: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["priest_guangyao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 3, "priest"]
        },
        stone_longmianjiaoguan: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["priest_xundao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2, "priest"]
        },
        stone_shengdianzhishi: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["priest_puzhao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [5, 4, "priest"]
        },
        stone_suoxiaojishi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["priest_suoxiao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2, "priest"]
        },
        stone_anyingzisi: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["priest_shixin"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 4, "priest"]
        },
        stone_guangmingquan: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["priest_shengshui"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 0, "priest"]
        },
        stone_muguangchulong: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["priest_muguang"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 1, "priest"]
        },
        stone_shenshengyongshi: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["priest_shengguang"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [4, 3, "priest"]
        },
        stone_zhongshi: {
          sex: "male",
          group: "wei",
          hp: 1,
          skills: ["stone_zhongshi1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2]
        },
        stone_zhucangzhe: {
          sex: "male",
          group: "wei",
          hp: 1,
          skills: ["stone_zhucangzhe1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2]
        },
        stone_huoqiangshou: {
          sex: "male",
          group: "wei",
          hp: 3,
          skills: ["stone_huoqiangshou1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1]
        },
        stone_lansaizhanshi: {
          sex: "male",
          group: "shu",
          hp: 1,
          skills: ["stone_chongfeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2]
        },
        stone_kutongsiseng: {
          sex: "male",
          group: "shu",
          hp: 1,
          skills: ["stone_kutongsiseng1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2]
        },
        stone_yuanguanying: {
          sex: "male",
          group: "shu",
          hp: 3,
          skills: ["stone_yuanguanying1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1]
        },
        stone_dijieshicong: {
          sex: "male",
          group: "wu",
          hp: 2,
          skills: ["stone_dijieshicong1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 1]
        },
        stone_yaosaishouwei: {
          sex: "male",
          group: "wu",
          hp: 2,
          skills: ["stone_yaosaishouwei1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 1]
        },
        stone_famingjia: {
          sex: "male",
          group: "wu",
          hp: 3,
          skills: ["stone_famingjia1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1]
        },
        stone_chilundashi: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["stone_chilundashi1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 1]
        },
        stone_hanguangzhizhe: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["stone_hanguangzhizhe1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2]
        },
        stone_aihaozhihun: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["stone_aihaozhihun1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1]
        },
        stone_fennuxiaoji: {
          sex: "male",
          group: "qun",
          hp: 1,
          skills: ["stone_fennuxiaoji1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2]
        },
        stone_juxingchanchu: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["stone_juxingchanchu1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 1]
        },
        stone_wuyi: {
          sex: "male",
          group: "qun",
          hp: 1,
          skills: ["jijiu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          dieAudios: ["wuyi"],
          extraModeData: [2, 2]
        },
        stone_langren: {
          sex: "male",
          group: "qun",
          hp: 1,
          skills: ["stone_qianxing"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2]
        },
        stone_shishigui: {
          sex: "male",
          group: "qun",
          hp: 2,
          skills: ["stone_shishigui1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 1]
        },
        stone_fatiaozhuru: {
          sex: "female",
          group: "qun",
          hp: 1,
          skills: ["stone_fatiaozhuru1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2]
        },
        stone_mingguangjisi: {
          sex: "female",
          group: "wu",
          hp: 2,
          skills: ["shushen"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 1]
        },
        stone_nianqingjisi: {
          sex: "female",
          group: "wei",
          hp: 2,
          skills: ["stone_zhufu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 1]
        },
        stone_aomishouwei: {
          sex: "female",
          group: "qun",
          hp: 1,
          skills: ["biyue"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [2, 2]
        },
        stone_yanjingshe: {
          sex: "female",
          group: "qun",
          hp: 2,
          skills: ["stone_yanjingshe1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 2]
        },
        stone_zhiyuzhe: {
          sex: "female",
          group: "qun",
          hp: 3,
          skills: ["stone_zhiyu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [3, 1]
        },
        stone_mafengzhuru: {
          sex: "female",
          group: "qun",
          hp: 1,
          skills: ["stone_mafengzhuru1"],
          isMinskin: true,
          isFellowInStoneMode: true,
          extraModeData: [1, 2]
        },
        stone_shumiao: {
          sex: "none",
          group: "wu",
          hp: 1,
          skills: [],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [1, 1]
        },
        stone_shuren: {
          sex: "none",
          group: "wu",
          hp: 2,
          skills: ["stone_chongfeng", "stone_zibao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 2]
        },
        stone_shurenx: {
          sex: "none",
          group: "wu",
          hp: 2,
          skills: [],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 2]
        },
        stone_shurenxx: {
          sex: "none",
          group: "wu",
          hp: 2,
          skills: ["lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 2]
        },
        stone_youlinglang: {
          sex: "none",
          group: "qun",
          hp: 2,
          skills: ["lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 2]
        },
        stone_xiaojingling: {
          sex: "none",
          group: "qun",
          hp: 1,
          skills: ["xuying"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [1, 1]
        },
        stone_zhumo: {
          sex: "none",
          group: "qun",
          hp: 2,
          skills: [],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 2]
        },
        stone_jingxiang: {
          sex: "none",
          group: "qun",
          hp: 2,
          skills: ["stone_jingxiang", "lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 0]
        },
        stone_shengguanghuwei: {
          sex: "female",
          group: "qun",
          hp: 2,
          skills: ["priest_shengguang"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [1, 1]
        },
        stone_liegou: {
          sex: "none",
          group: "qun",
          hp: 1,
          skills: ["stone_chongfeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [1, 2]
        },
        stone_mianyang: {
          sex: "none",
          group: "qun",
          hp: 1,
          skills: ["mage_mianyang"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [1, 0]
        },
        stone_qingwa: {
          sex: "none",
          group: "wu",
          hp: 1,
          skills: ["shaman_qingwa"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [1, 0]
        },
        stone_shengjiachong: {
          sex: "none",
          group: "qun",
          hp: 1,
          skills: ["lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [1, 1]
        },
        stone_tuteng1: {
          sex: "none",
          group: "qun",
          hp: 2,
          skills: ["shaman_tuteng", "lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 0]
        },
        stone_tuteng2: {
          sex: "none",
          group: "qun",
          hp: 2,
          skills: ["shaman_tuteng", "shaman_zhuore"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 0]
        },
        stone_tuteng3: {
          sex: "none",
          group: "qun",
          hp: 2,
          skills: ["shaman_tuteng", "shaman_fali"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 0]
        },
        stone_tuteng4: {
          sex: "none",
          group: "qun",
          hp: 2,
          skills: ["shaman_tuteng", "shaman_zhiliao"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 0]
        },
        stone_xinbing: {
          sex: "none",
          group: "qun",
          hp: 2,
          skills: [],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          extraModeData: [2, 0]
        },
        stone_siwangzhiyi: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["stone_mieshi"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend"],
          extraModeData: [6, 4]
        },
        stone_alaikesita: {
          sex: "female",
          group: "qun",
          hp: 4,
          skills: ["stone_fushi"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend"],
          extraModeData: [6, 4]
        },
        stone_nuoziduomu: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["stone_shixu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend"],
          extraModeData: [6, 4]
        },
        stone_maligousi: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["stone_mowang"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend"],
          extraModeData: [6, 2]
        },
        stone_aolajier: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["stone_chongfeng", "shaman_fengnu", "paladin_hudun", "lschaofeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend_shaman"],
          extraModeData: [6, 4]
        },
        stone_andongni: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["stone_zhiyin"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend_mage"],
          extraModeData: [6, 4]
        },
        stone_jialakesi: {
          sex: "male",
          group: "qun",
          hp: 6,
          skills: ["stone_bianshen"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend_warlock"],
          extraModeData: [6, 0]
        },
        stone_jialakesix: {
          sex: "male",
          group: "qun",
          hp: 6,
          skills: ["stone_lianyu"],
          trashBin: ["modeimage"],
          isHiddenInStoneMode: true,
          isSpecialInStoneMode: true
        },
        stone_kelushi: {
          sex: "male",
          group: "qun",
          hp: 5,
          skills: ["stone_chongfeng"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend_hunter"],
          extraModeData: [6, 5]
        },
        stone_geluomashi: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["stone_chongfeng", "stone_jinu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend_warrior"],
          extraModeData: [6, 4]
        },
        stone_aidewen: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["stone_lianji"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend_rogue"],
          extraModeData: [6, 3]
        },
        stone_sainaliusi: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["stone_shenyu"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend_druid"],
          extraModeData: [6, 3]
        },
        stone_fuding: {
          sex: "male",
          group: "qun",
          hp: 3,
          skills: ["paladin_hudun", "lschaofeng", "stone_fuchou"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend_paladin"],
          extraModeData: [6, 3]
        },
        stone_weilun: {
          sex: "male",
          group: "qun",
          hp: 4,
          skills: ["stone_shenyou"],
          isMinskin: true,
          isFellowInStoneMode: true,
          isHiddenInStoneMode: true,
          trashBin: ["stonelegend_priest"],
          extraModeData: [6, 6]
        }
      }
    },
    careerList: ["mage", "shaman", "druid", "paladin", "rogue", "priest", "hunter", "warrior", "warlock"],
    game: {
      reserveDead: true,
      bannedcards: ["lebu", "xietianzi"],
      onwash() {
        if (_status.mode != "deck") {
          return;
        }
        var list = [];
        for (var i = 0; i < ui.discardPile.childElementCount; i++) {
          var type2 = get.type(ui.discardPile.childNodes[i]);
          if (type2 == "stonecard" || type2 == "stonecharacter") {
            list.push(ui.discardPile.childNodes[i]);
          }
        }
        while (list.length) {
          list.shift().remove();
        }
      },
      getVideoName() {
        var str = get.translation(game.me.name);
        if (game.me.name2) {
          str += "/" + get.translation(game.me.name2);
        }
        var name = [str, "\u7089\u77F3 - " + get.config("battle_number") + "\u4EBA"];
        return name;
      },
      updateStatusCount() {
        _status.friendCount.innerHTML = "\u53CB\u519B: " + get.cnNumber(1 + _status.mylist.length / (_status.double_character ? 2 : 1), true);
        _status.enemyCount.innerHTML = "\u654C\u519B: " + get.cnNumber(1 + _status.enemylist.length / (_status.double_character ? 2 : 1), true);
      },
      stoneLoop(player2) {
        var next = game.createEvent("phaseLoop");
        next.player = player2;
        next.setContent(async function(event2, trigger2, player3) {
          _status.roundStart = game.me;
          await event2.player.phase();
          await event2.trigger("phaseOver");
          if (event2.player.actcharacterlist.length > 0) {
            for (const current2 of event2.player.actcharacterlist) {
              event2.player = current2;
              await event2.player.phase();
              await event2.trigger("phaseOver");
            }
          }
          while (true) {
            event2.player = event2.player === game.me ? game.enemy : game.me;
            const next2 = event2.player.phase();
            event2.next.remove(next2);
            if (lib.onround.every((i) => i(next2, event2.player))) {
              if (_status.roundStart === event2.player && _status.globalHistory.some((i) => i.isRound)) {
                game.log();
                await event2.trigger("roundEnd");
              }
            }
            event2.next.push(next2);
            await next2;
            await event2.trigger("phaseOver");
            if (event2.player.actcharacterlist.length > 0) {
              for (const current2 of event2.player.actcharacterlist) {
                event2.player = current2;
                await event2.player.phase();
                await event2.trigger("phaseOver");
              }
            }
          }
        });
      },
      initStone() {
        var list = [], list2 = [], list3 = {}, list4 = {};
        for (var i = 0; i < lib.careerList.length; i++) {
          list3[lib.careerList[i]] = [];
          list4[lib.careerList[i]] = [];
        }
        var i, j, name;
        for (var i in lib.characterPack.mode_stone) {
          lib.character[i] = lib.characterPack.mode_stone[i];
          if (lib.character[i].isSpecialInStoneMode) {
            continue;
          }
          lib.character[i].skills.add("stonesha");
          lib.character[i].skills.add("stoneshan");
          lib.character[i].skills.add("stonedraw");
          name = i + "_stonecharacter";
          lib.card[name] = {
            image: "image/mode/stone/character/" + i + ".jpg",
            stoneact: lib.character[i].extraModeData[0],
            career: lib.character[i].extraModeData[2] || null
          };
          for (j in lib.element.stonecharacter) {
            lib.card[name][j] = lib.element.stonecharacter[j];
          }
          lib.translate[name] = get.translation(i);
          lib.translate[name + "_info"] = get.skillintro(i);
          if (lib.character[i].isHiddenInStoneMode) {
            lib.card[name].stonehidden = true;
            continue;
          }
          if (!lib.character[i].extraModeData[2]) {
            if (lib.character[i].extraModeData[0] < 3) {
              list.push(name);
            } else {
              list2.push(name);
            }
          } else {
            list3[lib.character[i].extraModeData[2]].push(name);
          }
        }
        if (_status.mode == "deck") {
          lib.spells = [];
          var spells = lib.cardPack.mode_stone;
          for (var i = 0; i < spells.length; i++) {
            if (lib.card[spells[i]].stonehidden) {
              continue;
            }
            if (lib.card[spells[i]].career) {
              list4[lib.card[spells[i]].career].push(spells[i]);
            } else {
              lib.spells.push(spells[i]);
            }
          }
          lib.careerSpells = list4;
          lib.minions = list.concat(list2);
          lib.careerMinions = list3;
          if (!lib.storage.deckList) {
            lib.storage.deckList = {};
          }
        } else {
          delete game.modPhaseDraw;
          var random_length = parseInt(get.config("random_length").slice(2));
          if (!random_length) {
            random_length = 80;
          }
          var addedcardcount = Math.ceil(lib.card.list.length / random_length);
          var addedcardcount2 = Math.ceil(lib.card.list.length / random_length / 2);
          var suit = ["heart", "diamond", "club", "spade"];
          while (addedcardcount--) {
            for (i = 0; i < list.length; i++) {
              lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), list[i]]);
            }
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_shengerpingdeng"]);
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_anyingkuangluan"]);
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_jingshenkongzhi"]);
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_binghuan"]);
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_zuzhou"]);
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_diyulieyan"]);
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_diyulieyan"]);
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_chenmo"]);
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_xishengqiyue"]);
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_zhiliaoshui"]);
          }
          while (addedcardcount2--) {
            for (i = 0; i < list2.length; i++) {
              lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), list2[i]]);
            }
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_morizaihuo"]);
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_zhiliaozhichu"]);
            lib.card.list.push([suit.randomGet(), Math.ceil(Math.random() * 13), "spell_wangzhezhufu"]);
          }
          lib.card.list.randomSort();
        }
        lib.skill._recasting.usable = 3;
        for (var i in lib.skill) {
          if (lib.skill[i].seatRelated === true) {
            lib.skill[i] = {};
            if (lib.translate[i + "_info"]) {
              lib.translate[i + "_info"] = "\u6B64\u6A21\u5F0F\u4E0B\u4E0D\u53EF\u7528";
            }
          }
        }
        for (i in lib.card) {
          if (lib.card[i].type == "equip") {
            lib.card[i].stoneact = 0;
          } else {
            if (typeof lib.card[i].stoneact === "number" && !lib.card[i].addinfo) {
              lib.card[i].addinfo = "\u6D88\u8017: " + lib.card[i].stoneact;
              lib.card[i].addinfomenu = "\u6D88\u8017\uFF1A" + lib.card[i].stoneact;
            }
          }
        }
        _status.deadfriend = [];
        _status.deadenemy = [];
        game.additionaldead = [];
      },
      chooseCharacter() {
        var next = game.createEvent("chooseCharacter");
        next.showConfig = true;
        next.setContent(function() {
          "step 0";
          ui.arena.classList.add("choose-character");
          var i;
          var list = [];
          event.list = list;
          for (i in lib.character) {
            if (lib.character[i].isMinskin) {
              continue;
            }
            if (lib.character[i].isHiddenInStoneMode) {
              continue;
            }
            if (lib.config.forbidstone.includes(i)) {
              continue;
            }
            if (lib.filter.characterDisabled(i)) {
              continue;
            }
            list.push(i);
          }
          list.randomSort();
          var dialog = ui.create.dialog("\u6309\u987A\u5E8F\u9009\u62E9\u51FA\u573A\u89D2\u8272" + (get.config("double_character") ? "\uFF08\u53CC\u5C06\uFF09" : ""), "hidden");
          dialog.add("0/" + (get.config("double_character") ? 2 : 1) * get.config("battle_number"));
          dialog.add([list.slice(0, get.config("battle_number") * 2 + 5), "character"]);
          dialog.open();
          var next2 = game.me.chooseButton(dialog, true).set("onfree", true);
          next2.selectButton = function() {
            return (get.config("double_character") ? 2 : 1) * get.config("battle_number");
          };
          next2.custom.add.button = function() {
            if (ui.cheat2 && ui.cheat2.backup) {
              return;
            }
            _status.event.dialog.content.childNodes[0].innerHTML = "\u6309\u987A\u5E8F\u9009\u62E9\u51FA\u573A\u89D2\u8272" + (get.config("double_character") ? "\uFF08\u53CC\u5C06\uFF09" : "");
            _status.event.dialog.content.childNodes[1].innerHTML = ui.selected.buttons.length + "/" + _status.event.selectButton();
          };
          event.changeDialog = function() {
            if (ui.cheat2 && ui.cheat2.dialog == _status.event.dialog) {
              return;
            }
            if (game.changeCoin) {
              game.changeCoin(-3);
            }
            list.randomSort();
            var buttons2 = ui.create.div(".buttons");
            var node = _status.event.dialog.buttons[0].parentNode;
            _status.event.dialog.buttons = ui.create.buttons(list.slice(0, get.config("battle_number") * 2 + 5), "character", buttons2);
            _status.event.dialog.content.insertBefore(buttons2, node);
            buttons2.addTempClass("start");
            node.remove();
            game.uncheck();
            game.check();
          };
          ui.create.cheat = function() {
            _status.createControl = ui.cheat2;
            ui.cheat = ui.create.control("\u66F4\u6362", event.changeDialog);
            delete _status.createControl;
          };
          if (lib.onfree) {
            lib.onfree.push(function() {
              event.dialogxx = ui.create.characterDialog("heightset");
              if (ui.cheat2) {
                ui.cheat2.addTempClass("controlpressdownx", 500);
                ui.cheat2.classList.remove("disabled");
              }
              event.dialogxx.style.height = (game.layout == "newlayout" ? 350 : 410) + "px";
              event.dialogxx._scrollset = true;
            });
          } else {
            event.dialogxx = ui.create.characterDialog("heightset");
          }
          ui.create.cheat2 = function() {
            ui.cheat2 = ui.create.control("\u81EA\u7531\u9009\u5C06", function() {
              if (this.dialog == _status.event.dialog) {
                if (game.changeCoin) {
                  game.changeCoin(10);
                }
                this.dialog.close();
                _status.event.dialog = this.backup;
                this.backup.open();
                delete this.backup;
                game.uncheck();
                game.check();
                if (ui.cheat) {
                  ui.cheat.addTempClass("controlpressdownx", 500);
                  ui.cheat.classList.remove("disabled");
                }
              } else {
                if (game.changeCoin) {
                  game.changeCoin(-10);
                }
                this.backup = _status.event.dialog;
                _status.event.dialog.close();
                _status.event.dialog = _status.event.parent.dialogxx;
                this.dialog = _status.event.dialog;
                this.dialog.open();
                game.uncheck();
                game.check();
                if (ui.cheat) {
                  ui.cheat.classList.add("disabled");
                }
              }
            });
            if (lib.onfree) {
              ui.cheat2.classList.add("disabled");
            }
          };
          if (!ui.cheat && get.config("change_choice")) {
            ui.create.cheat();
          }
          if (!ui.cheat2 && get.config("free_choose")) {
            ui.create.cheat2();
          }
          "step 1";
          if (ui.cheat) {
            ui.cheat.close();
            delete ui.cheat;
          }
          if (ui.cheat2) {
            ui.cheat2.close();
            delete ui.cheat2;
          }
          if (ui.deckcontrol) {
            ui.deckcontrol.remove();
            delete ui.deckcontrol;
          }
          _status.mylist = result.links.slice(0);
          for (var i = 0; i < result.links.length; i++) {
            event.list.remove(result.links[i]);
          }
          event.list.randomSort();
          _status.enemylist = event.list.slice(0, result.links.length);
          _status.double_character = get.config("double_character");
          "step 2";
          event.choosingDeck = true;
          if (_status.mode == "deck") {
            _status.deck = [];
            if (!_status.auto) {
              ui.auto.hide();
              game.pause();
              var list = _status.mylist.slice(0);
              if (_status.double_character) {
                event.dialog = ui.create.dialog("", "hidden", "forcebutton");
              } else {
                event.dialog = ui.create.dialog("", "hidden", "forcebutton");
              }
              var buttons = ui.create.div(".buttons", event.dialog.content);
              var currentNode = null;
              var clickButton = function(click) {
                if (!event.choosingDeck) {
                  return;
                }
                if (click !== false) {
                  _status.deck.push(this.name);
                }
                if (currentNode) {
                  currentNode.delete();
                }
                if (list.length) {
                  var names = [];
                  if (_status.double_character) {
                    names.push(list.shift());
                    names.push(list.shift());
                    event.dialog.content.firstChild.innerHTML = "\u4E3A" + get.translation(names[0]) + "/" + get.translation(names[1]) + "\u9009\u62E9\u4E00\u4E2A\u5361\u7EC4";
                    currentNode = ui.create.player().init(names[0], names[1]);
                  } else {
                    names.push(list.shift());
                    event.dialog.content.firstChild.innerHTML = "\u4E3A" + get.translation(names[0]) + "\u9009\u62E9\u4E00\u4E2A\u5361\u7EC4";
                    currentNode = ui.create.player().init(names[0]);
                  }
                  currentNode.classList.add("stone_deck");
                  ui.arena.appendChild(currentNode);
                  ui.refresh(currentNode);
                  currentNode.classList.add("shown");
                } else {
                  event.choosingDeck = false;
                  event.dialog.close();
                  ui.auto.show();
                  game.resume();
                }
              };
              clickButton(false);
              for (var i in lib.storage.deckList) {
                if (lib.storage.deckList[i].deck.length == 30) {
                  var deckitem = ui.create.div(".deckitem.shadowed", "<span>" + i + "</span>", buttons, clickButton);
                  ui.create.div(".menubutton.round", deckitem).dataset.career = lib.storage.deckList[i].career;
                  deckitem.name = i;
                }
              }
              for (var i = 0; i < lib.careerList.length; i++) {
                var deckitem = ui.create.div(".deckitem.shadowed", "<span>\u968F\u673A</span>", buttons, clickButton);
                ui.create.div(".menubutton.round", deckitem).dataset.career = lib.careerList[i];
                deckitem.name = "random:" + lib.careerList[i];
              }
              event.dialog.open();
            } else {
              var bn = parseInt(get.config("battle_number"));
              for (var i = 0; i < bn; i++) {
                _status.deck.push("random");
              }
            }
          }
          "step 3";
          game.addRecentCharacter.apply(this, _status.mylist);
          if (ui.coin) {
            _status.coinCoeff = get.coinCoeff(_status.mylist);
          }
          if (_status.double_character) {
            game.me.init(_status.mylist.shift(), _status.mylist.shift());
            game.enemy.init(_status.enemylist.shift(), _status.enemylist.shift());
          } else {
            game.me.init(_status.mylist.shift());
            game.enemy.init(_status.enemylist.shift());
          }
          game.me.maxHp++;
          game.me.hp++;
          game.me.update();
          game.enemy.maxHp++;
          game.enemy.hp++;
          game.enemy.update();
          if (_status.mode == "deck") {
            get.deck(game.me, _status.deck.shift());
            get.deck(game.enemy, "random");
          }
          ui.control.style.transitionDuration = "0s";
          ui.refresh(ui.control);
          ui.arena.classList.remove("choose-character");
          setTimeout(function() {
            ui.control.style.transitionDuration = "";
          }, 500);
        });
      }
    },
    get: {
      rawAttitude(from, to) {
        var num;
        if (to.isMin() && !to.hasSkill("lschaofeng")) {
          num = 5;
        } else {
          num = 6;
        }
        return num * (from.side == to.side ? 1 : -1);
      },
      stonecard(type2, career) {
        var list = [];
        for (var i in lib.card) {
          if (lib.card[i].stonehidden) {
            continue;
          }
          if (lib.card[i].type != "stonecard" && lib.card[i].type != "stonecharacter") {
            continue;
          }
          if (type2 == 1 && lib.card[i].type != "stonecard") {
            continue;
          }
          if (type2 == 2 && lib.card[i].type != "stonecharacter") {
            continue;
          }
          if (career && lib.card[i].career != career) {
            continue;
          }
          list.push(i);
        }
        return list;
      },
      deck(player2, name) {
        var career, deck;
        if (name == "random" || name.indexOf("random:") == 0) {
          if (name == "random") {
            career = lib.careerList.randomGet();
            name = name + ":" + career;
          } else {
            career = name.slice(7);
          }
          deck = lib.careerMinions[career].randomGets(6).concat(lib.careerMinions[career].randomGets(6)).concat(lib.minions.randomGets(6)).concat(lib.spells.randomGets(4)).concat(lib.careerSpells[career].randomGets(4)).concat(lib.careerSpells[career].randomGets(4));
        } else {
          career = lib.storage.deckList[name].career;
          deck = lib.storage.deckList[name].deck.slice(0);
        }
        deck.sort(function(a, b) {
          if (a > b) {
            return 1;
          }
          if (a == b) {
            return 0;
          }
          return -1;
        });
        player2.deck = name;
        player2.career = career;
        if (!player2.node.career) {
          player2.node.career = ui.create.div(".menubutton.round.identity", player2);
          player2.node.career.dataset.career = career;
          lib.setIntro(player2.node.career, null, true);
        }
        if (!player2.deckCards) {
          player2.deckCards = [];
        }
        for (var i = 0; i < deck.length; i++) {
          player2.deckCards.push(game.createCard(deck[i]));
        }
      }
    },
    cardType: {
      stonecard: -0.5,
      stonecharacter: 1
    },
    card: {
      spell_siwangchanrao: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 1,
        career: "warlock",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          "step 0";
          target.damage();
          "step 1";
          if (target.isDead()) {
            player.drawDeck();
          }
        },
        ai: {
          order: 2,
          value: 5,
          useful: 5,
          result: {
            target: -1
          },
          tag: {
            damage: 1
          }
        }
      },
      spell_ansezhadan: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        career: "warlock",
        filterTarget: true,
        content() {
          target.damage(2);
        },
        ai: {
          order: 8,
          value: 5,
          useful: 5,
          result: {
            target: -2
          },
          tag: {
            damage: 2
          }
        }
      },
      spell_emozhixin: {
        type: "stonecard",
        stoneact: 4,
        career: "warlock",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          if (target.side != player.side) {
            target.damage(4);
          } else {
            target.draw(4);
          }
        },
        ai: {
          order: 4,
          value: 3,
          useful: 3,
          result: {
            target(player2, target2) {
              if (target2.side != player2.side) {
                return -3;
              } else {
                return 2;
              }
            }
          }
        }
      },
      spell_heianqiyue: {
        type: "stonecard",
        stoneact: 4,
        career: "warlock",
        enable: true,
        fullimage: true,
        notarget: true,
        content() {
          "step 0";
          var fellows = player.getEnemy().getFellow();
          if (fellows.length) {
            fellows.randomGet().die();
          }
          "step 1";
          var fellows = player.getEnemy().getFellow();
          if (fellows.length) {
            fellows.randomGet().die();
          }
          "step 2";
          var hs = player.getCards("h");
          if (hs.length) {
            player.discard(hs.randomGets(2));
          }
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            player(player2) {
              if (player2.getEnemy().countFellow() >= 2) {
                return 1;
              }
              return 0;
            }
          }
        }
      },
      spell_linghunhongxi: {
        type: "stonecard",
        stoneact: 4,
        career: "warlock",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          "step 0";
          target.die();
          "step 1";
          player.recover();
        },
        ai: {
          order: 7.5,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return -target2.hp - target2.countCards("h") / 2;
            }
          }
        }
      },
      spell_fushishu: {
        type: "stonecard",
        stoneact: 2,
        career: "warlock",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && !target2.hasSkill("warlock_fushishu");
        },
        content() {
          target.addSkill("warlock_fushishu");
        },
        ai: {
          order: 7.5,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return -target2.hp - target2.countCards("h") / 2;
            }
          }
        }
      },
      spell_fuchoudaji: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        career: "warrior",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        selectTarget: -1,
        content() {
          if (player.hp <= 2) {
            target.damage(3);
          } else {
            target.damage();
          }
        },
        ai: {
          order: 8.9,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_yingyongdaji: {
        type: "stonecard",
        stoneact: 2,
        career: "warrior",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.side != player2.side;
        },
        content() {
          "step 0";
          player.damage(2, target);
          "step 1";
          target.damage(2);
        },
        ai: {
          order: 8,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              if (player2.hujia >= 2) {
                return -1.5;
              }
              if (player2.hujia == 1) {
                if (player2.hp > 3) {
                  return -1.5;
                }
                return 0;
              }
              return 0;
            }
          },
          tag: {
            damage: 1
          }
        }
      },
      spell_zhandounuhuo: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side && game.players[i].isDamaged()) {
              return true;
            }
          }
          return false;
        },
        stoneact: 1,
        career: "warrior",
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          var num = 0;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player.side && game.players[i].isDamaged()) {
              num++;
            }
          }
          if (num) {
            player.drawDeck(num);
          }
        },
        ai: {
          order: 0.5,
          result: {
            player: 1
          }
        }
      },
      spell_kuangbao: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        career: "warrior",
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.isDamaged();
        },
        content() {
          target.draw(4);
        },
        ai: {
          order: 6,
          value: 3,
          useful: 3,
          result: {
            target: 1
          }
        }
      },
      spell_chongfeng: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 2,
        career: "warrior",
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.isTurnedOver();
        },
        content() {
          "step 0";
          target.draw(3);
          "step 1";
          if (target.isTurnedOver()) {
            target.turnOver();
          }
        },
        ai: {
          order: 6,
          value: 3,
          useful: 3,
          result: {
            target(player2, target2) {
              if (target2.isTurnedOver()) {
                return 2;
              }
              return 1;
            }
          }
        }
      },
      spell_zhongnian: {
        type: "stonecard",
        stoneact: 3,
        career: "warrior",
        enable(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side && game.players[i].isDamaged()) {
              return true;
            }
          }
          return false;
        },
        fullimage: true,
        filterTarget: true,
        content() {
          var num = 0;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player.side && game.players[i].isDamaged()) {
              num++;
            }
          }
          if (num) {
            target.damage(Math.min(3, num));
          }
        },
        ai: {
          order: 7.2,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              var num = 0;
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].side == player2.side && game.players[i].isDamaged()) {
                  num++;
                  if (num >= 2) {
                    return -1.5;
                  }
                }
              }
              return 0;
            },
            tag: {
              damage: 1
            }
          }
        }
      },
      spell_jinyingduijue: {
        type: "stonecard",
        stoneact: 4,
        career: "paladin",
        enable(card2, player2) {
          var n1 = player2.countFellow();
          var n2 = player2.getEnemy().countFellow();
          return n1 > 0 && n2 > 0 && n1 + n2 > 2;
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        selectTarget: -1,
        multitarget: true,
        multiline: true,
        content() {
          "step 0";
          if (!targets.length) {
            event.finish();
            return;
          }
          var maxf = [], maxe = [];
          for (var i = 0; i < targets.length; i++) {
            if (targets[i].side == player.side) {
              if (!maxf.length || targets[i].hp == maxf[0].hp) {
                maxf.push(targets[i]);
              } else if (targets[i].hp > maxf[0].hp) {
                maxf.length = 0;
                maxf.push(targets[i]);
              }
            } else {
              if (!maxe.length || targets[i].hp == maxe[0].hp) {
                maxe.push(targets[i]);
              } else if (targets[i].hp > maxe[0].hp) {
                maxe.length = 0;
                maxe.push(targets[i]);
              }
            }
          }
          if (maxf.length) {
            targets.remove(maxf.randomGet());
          }
          if (maxe.length) {
            targets.remove(maxe.randomGet());
          }
          targets.sort(lib.sort.seat);
          event.targets = targets;
          "step 1";
          if (event.targets.length) {
            event.targets.shift().die();
            event.redo();
          }
        },
        ai: {
          order: 9,
          value: 2,
          useful: 2,
          result: {
            player(player2, target2) {
              return player2.getEnemy().countFellow() - player2.countFellow();
            }
          }
        }
      },
      spell_zhihuizhufu: {
        type: "stonecard",
        stoneact: 1,
        career: "paladin",
        enable(card2, player2) {
          return !player2.isMin();
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && !target2.hasSkill("paladin_zhihuizhufu");
        },
        content() {
          target.addSkill("paladin_zhihuizhufu");
          target.storage.paladin_zhihuizhufu = player;
        },
        ai: {
          order: 2,
          value: 5,
          useful: 5,
          result: {
            player(player2, target2) {
              return target2.hp;
            }
          }
        }
      },
      spell_shenshengfennu: {
        type: "stonecard",
        stoneact: 5,
        career: "paladin",
        enable: true,
        fullimage: true,
        filterTarget: true,
        content() {
          "step 0";
          event.card = player.getDeckCards()[0];
          player.gain(event.card, "gain2", "log");
          "step 1";
          var num = lib.card[event.card.name].stoneact;
          if (num && typeof num == "number") {
            target.damage(num);
          }
        },
        ai: {
          order: 6,
          value: 2,
          useful: 2,
          result: {
            target: -2
          },
          tag: {
            damage: 2
          }
        }
      },
      spell_yongshizhufu: {
        type: "stonecard",
        stoneact: 2,
        career: "paladin",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.countCards("h") > 0;
        },
        content() {
          target.draw(target.countCards("h"));
        },
        ai: {
          order: 4,
          value: 2,
          useful: 2,
          result: {
            target(player2, target2) {
              return Math.max(0, target2.countCards("h") - 1);
            }
          }
        }
      },
      spell_shenpan: {
        type: "stonecard",
        stoneact: 2,
        career: "paladin",
        enable(card2, player2) {
          var num = player2.getEnemy().countFellow();
          return num > 0 && num >= player2.countFellow();
        },
        fullimage: true,
        notarget: true,
        content() {
          var target2 = player.getEnemy().getFellow().randomGet();
          player.line(target2);
          target2.die();
        },
        ai: {
          order: 9,
          value: 4,
          useful: 4,
          result: {
            player: 1
          }
        }
      },
      spell_zhengqianghaosheng: {
        type: "stonecard",
        stoneact: 2,
        career: "paladin",
        enable(card2, player2) {
          return !player2.hasSkill("paladin_zhengqianghaosheng");
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return player2 == target2;
        },
        selectTarget: -1,
        content() {
          player.addSkill("paladin_zhengqianghaosheng");
        },
        ai: {
          order: 3,
          value: 4,
          useful: 4,
          result: {
            player(player2) {
              if (player2.countFellow() >= 2) {
                return 1;
              }
              return 0;
            }
          }
        }
      },
      spell_zhenyanshu: {
        type: "stonecard",
        stoneact: 1,
        career: "priest",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          target.maxHp++;
          target.hp++;
          target.update();
          player.drawDeck();
        },
        ai: {
          order: 7,
          value: 3,
          useful: 3,
          result: {
            target(player2, target2) {
              return Math.max(1, 10 - target2.hp);
            }
          }
        }
      },
      spell_enzeshu: {
        type: "stonecard",
        stoneact: 3,
        career: "priest",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          target.maxHp += 3;
          target.hp += 3;
          target.update();
        },
        ai: {
          order: 5,
          value: 3,
          useful: 3,
          result: {
            target(player2, target2) {
              return Math.max(1, 10 - target2.hp);
            }
          }
        }
      },
      spell_anyingxingtai: {
        type: "stonecard",
        stoneact: 2,
        career: "priest",
        recastable: true,
        enable(event2, player2) {
          if (player2.career != "priest") {
            return false;
          }
          return !player2.storage.anyingxingtai || player2.storage.anyingxingtai < 2;
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return player2 == target2;
        },
        selectTarget: -1,
        content() {
          if (typeof player.storage.anyingxingtai != "number") {
            player.storage.anyingxingtai = 1;
          } else if (player.storage.anyingxingtai < 2) {
            player.storage.anyingxingtai = 2;
          }
          player.markSkill("priest_anyingxingtai");
        },
        ai: {
          order: 6.1,
          value: 3,
          useful: 3,
          result: {
            player: 1
          }
        }
      },
      spell_kuaisuzhiliao: {
        type: "stonecard",
        stoneact: 2,
        career: "priest",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          if (player2.hasFellowSkill("priest_hunwu")) {
            return true;
          }
          return target2.hp < target2.maxHp;
        },
        content() {
          var num = 2;
          if (player.hasFellowSkill("stone_shenyou")) {
            num = 4;
          }
          if (player.hasFellowSkill("priest_hunwu")) {
            target.loseHp(num);
          } else {
            target.recover(num);
          }
        },
        ai: {
          order: 7,
          value: 7,
          useful: 5,
          result: {
            target(player2, target2) {
              if (player2.hasFellowSkill("priest_hunwu")) {
                return -2;
              }
              return get.recoverEffect(target2, player2, target2);
            }
          }
        }
      },
      spell_kongxinshu: {
        type: "stonecard",
        stoneact: 3,
        career: "priest",
        enable(card2, player2) {
          return player2.canAddFellow();
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2 == player2.getEnemy();
        },
        selectTarget: -1,
        content() {
          if (!player.canAddFellow()) {
            return;
          }
          var deck = player.getEnemy().deckCards;
          if (deck) {
            var list = [];
            for (var i = 0; i < deck.length; i++) {
              if (get.type(deck[i]) == "stonecharacter") {
                list.push(deck[i].name);
              }
            }
            if (list.length) {
              var name = list.randomGet();
              player.addFellowAuto(name.slice(0, name.indexOf("_stonecharacter")));
            }
          }
        },
        ai: {
          order: 3,
          value: 2,
          useful: 2,
          result: {
            player: 1
          }
        }
      },
      spell_xinlinghanbao: {
        type: "stonecard",
        stoneact: 2,
        career: "priest",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2 == player2.getEnemy();
        },
        selectTarget: -1,
        content() {
          var num = 2;
          target.damage(num);
        },
        ai: {
          order: 6,
          value: 5,
          useful: 5,
          result: {
            target: -2
          },
          tag: {
            damage: 2
          }
        }
      },
      spell_shalumingling: {
        type: "stonecard",
        stoneact: 2,
        career: "hunter",
        enable: true,
        fullimage: true,
        filterTarget: true,
        content() {
          var num = 1;
          var friends = player.getFellow();
          for (var i = 0; i < friends.length; i++) {
            if (lib.beastList.includes(friends[i].name)) {
              num = 2;
              break;
            }
          }
          target.damage(num);
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target: -2
          },
          tag: {
            damage: 2
          }
        }
      },
      spell_dubiao: {
        type: "stonecard",
        stoneact: 0,
        career: "hunter",
        enable: true,
        fullimage: true,
        notarget: true,
        content() {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != player.side) {
              list.push(game.players[i]);
            }
          }
          if (list.length) {
            var target2 = list.randomGet();
            target2.damage();
            player.line(target2);
          }
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_tanxianmao: {
        type: "stonecard",
        stoneact: 2,
        career: "hunter",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.side == player2.side;
        },
        content() {
          target.maxHp++;
          target.hp++;
          target.update();
          target.draw();
          target.addSkill("hunter_tanxianmao");
        },
        ai: {
          order: 2,
          value: 2,
          useful: 2,
          result: {
            target(player2, target2) {
              return Math.max(1, 10 - target2.hp);
            }
          }
        }
      },
      spell_zhuizongshu: {
        type: "stonecard",
        stoneact: 1,
        career: "hunter",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return player2 == target2;
        },
        selectTarget: -1,
        content() {
          "step 0";
          player.chooseCardButton("\u9009\u62E9\u4E00\u5F20\u52A0\u5165\u624B\u724C", player.getDeckCards(3), true);
          "step 1";
          player.gain(result.links, "draw");
        },
        ai: {
          order: 2,
          value: 3,
          useful: 3,
          result: {
            player: 1
          }
        }
      },
      spell_qiangfengsheji: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        career: "hunter",
        filterTarget(card2, player2, target2) {
          return target2.side != player2.side && target2.isMin();
        },
        selectTarget: [1, 2],
        content() {
          "step 0";
          target.damage();
          "step 1";
          if (target.isAlive()) {
            var hs = target.getCards("h");
            if (hs.length) {
              target.discard(hs.randomGets(2));
            }
          }
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              if (target2.countCards("h")) {
                return -2;
              }
              return -1.5;
            }
          },
          tag: {
            damage: 1,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_tianjiangzhuqun: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return player2.canAddFellow();
        },
        stoneact: 3,
        career: "hunter",
        notarget: true,
        content() {
          "step 0";
          if (player.canAddFellow()) {
            player.addFellowAuto("stone_jiewangzhu");
          }
          "step 1";
          if (player.canAddFellow()) {
            player.addFellowAuto("stone_jiewangzhu");
          }
          "step 2";
          if (player.canAddFellow()) {
            player.addFellowAuto("stone_jiewangzhu");
          }
        },
        ai: {
          order: 9,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_conglinzhihun: {
        type: "stonecard",
        stoneact: 3,
        career: "druid",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return player2.side == target2.side && target2.isMin() && !target2.hasSkill("druid_conglinzhihun");
        },
        selectTarget: -1,
        content() {
          target.addSkill("druid_conglinzhihun");
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            player(player2) {
              var num = 0;
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].isMin() && game.players[i].side == player2.side && !game.players[i].hasSkill("druid_conglinzhihun")) {
                  num++;
                  if (num >= 2) {
                    return 1;
                  }
                }
              }
              return 0;
            }
          }
        }
      },
      spell_heiandiyu: {
        fullimage: true,
        type: "stonecard",
        enable: true,
        stoneact: 4,
        career: "druid",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        multitarget: true,
        targetprompt: ["\u589E\u52A0\u4F53\u529B\u5E76\u6478\u724C"],
        selectTarget: [0, 1],
        notarget: true,
        content() {
          "step 0";
          if (targets.length) {
            targets[0].maxHp++;
            targets[0].hp++;
            target.update();
            targets[0].draw(3);
            event.finish();
          } else {
            event.num = 0;
          }
          "step 1";
          if (player.canAddFellow() && event.num++ < 10) {
            player.addFellowAuto("stone_xiaojingling");
            event.redo();
          }
        },
        ai: {
          order: 5,
          result: {
            target(player2, target2) {
              return Math.max(1, target2.hp - target2.countCards("h"));
            }
          }
        }
      },
      spell_ziyang: {
        type: "stonecard",
        stoneact: 3,
        career: "druid",
        enable(card2, player2) {
          return player2.deckCards && !player2.isMin();
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return player2 == target2;
        },
        selectTarget: -1,
        content() {
          "step 0";
          if (player.hasSkill("druid_ziyang")) {
            player.drawDeck(3);
            event.finish();
          } else {
            player.chooseControl("\u83B7\u5F97\u884C\u52A8\u503C", "\u6478\u724C").ai = function() {
              if (player.countCards("h") <= 1) {
                return "\u6478\u724C";
              }
              return "\u83B7\u5F97\u884C\u52A8\u503C";
            };
          }
          "step 1";
          if (result.control == "\u6478\u724C") {
            player.drawDeck(3);
          } else {
            player.addSkill("druid_ziyang");
          }
        },
        ai: {
          order: 1,
          value: 4,
          useful: 4,
          result: {
            player: 1
          }
        }
      },
      spell_xingchenzhuiluo: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 6,
        career: "druid",
        targetprompt: ["\u9020\u6210\u4E94\u70B9\u4F24\u5BB3"],
        multitarget: true,
        filterTarget(card2, player2, target2) {
          return target2.side != player2.side && target2.isMin();
        },
        selectTarget: [0, 1],
        notarget: true,
        content() {
          "step 0";
          if (targets.length) {
            targets[0].damage(4);
            event.finish();
          } else {
            var list = player.getFellow(true);
            if (list.length) {
              list.sort(lib.sort.seat);
              event.list = list;
              player.line(list);
            } else {
              event.finish();
            }
          }
          "step 1";
          if (event.list.length) {
            event.list.shift().damage(2);
            event.redo();
          }
        },
        ai: {
          order: 7,
          useful: 5,
          value: 5,
          result: {
            target(player2, target2) {
              if (target2 == player2.getEnemy()) {
                return -2;
              }
              return -1;
            }
          },
          tag: {
            damage: 2
          }
        }
      },
      spell_fennu: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 2,
        career: "druid",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          "step 0";
          player.chooseControl("\u4E24\u70B9", "\u4E00\u70B9").prompt = "\u9020\u62102\u70B9\u4F24\u5BB3\uFF0C\u6216\u9020\u62101\u70B9\u4F24\u5BB3\u5E76\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C";
          "step 1";
          if (result.control == "\u4E00\u70B9") {
            target.damage();
          } else {
            target.damage(2);
            event.finish();
          }
          "step 2";
          player.drawDeck();
        },
        ai: {
          order: 8,
          value: 5,
          useful: 5,
          result: {
            target: -1
          },
          tag: {
            damage: 2
          }
        }
      },
      spell_fugen: {
        type: "stonecard",
        stoneact: 2,
        career: "druid",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          "step 0";
          target.die();
          "step 1";
          var list = [];
          for (var i in lib.card) {
            if (lib.card[i].stonehidden) {
              continue;
            }
            if (lib.card[i].type == "stonecharacter") {
              list.push(i);
            }
          }
          player.getEnemy().gain(game.createCard(list.randomGet()), "draw");
        },
        ai: {
          order: 8.8,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return -target2.hp - target2.countCards("h") / 2;
            }
          }
        }
      },
      spell_mengun: {
        type: "stonecard",
        stoneact: 2,
        career: "rogue",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.side != player2.side;
        },
        content() {
          "step 0";
          target.die()._triggered = null;
          event.name = target.name;
          "step 1";
          player.getEnemy().gain(game.createCard(event.name + "_stonecharacter"), "gain2");
        },
        ai: {
          order: 8.8,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return -target2.hp - target2.countCards("h") / 2;
            }
          }
        }
      },
      spell_jipao: {
        type: "stonecard",
        stoneact: 3,
        career: "rogue",
        enable(card2, player2) {
          return !player2.isMin();
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          if (!player.isMin()) {
            player.drawDeck(4);
          }
        },
        ai: {
          order: 1,
          value: 3,
          useful: 3,
          result: {
            player: 1
          }
        }
      },
      spell_beici: {
        type: "stonecard",
        stoneact: 0,
        career: "rogue",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.hp == target2.maxHp;
        },
        content() {
          target.loseHp();
        },
        ai: {
          order: 9,
          result: {
            target: -1
          },
          value: 6,
          useful: 6
        }
      },
      spell_weijisifu: {
        type: "stonecard",
        stoneact: 2,
        career: "rogue",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2 == player2.getEnemy();
        },
        selectTarget: -1,
        content() {
          if (target.deckCards) {
            var cards = [];
            for (var i = 0; i < 3; i++) {
              cards.push(game.createCard("spell_zhumo"));
            }
            player.$give(cards, target);
            for (var i = 0; i < cards.length; i++) {
              target.deckCards.push(cards[i]);
            }
            game.addGlobalSkill("rogue_zhumo");
          }
        },
        ai: {
          order: 6,
          value: 5,
          useful: 5,
          result: {
            target: -1
          }
        }
      },
      spell_zhumo: {
        type: "stonecard",
        stoneact: 0,
        enable: false,
        fullimage: true,
        stonehidden: true
      },
      spell_anzhongpohuai: {
        type: "stonecard",
        stoneact: 3,
        career: "rogue",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2 == player2.getEnemy();
        },
        selectTarget: -1,
        content() {
          "step 0";
          var list = target.getFellow();
          if (list.length) {
            list.randomGet().die({ source: player });
          }
          "step 1";
          var es = target.getCards("e");
          if (es.length) {
            target.discard(es.randomGet());
          }
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              if (target2.hasFellow()) {
                return -1;
              }
              return 0;
            }
          }
        }
      },
      spell_piaoqie: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 1,
        career: "rogue",
        filterTarget(card2, player2, target2) {
          return target2 == player2.getEnemy();
        },
        selectTarget: -1,
        content() {
          var cards = player.getEnemy().deckCards.randomGets(2);
          var list = [];
          for (var i = 0; i < cards.length; i++) {
            list.push(game.createCard(cards[i].name, cards[i].suit, cards[i].number, cards[i].nature));
          }
          if (list.length) {
            player.gain(list, "draw");
          }
        },
        ai: {
          order: 0.5,
          result: {
            player: 1
          }
        }
      },
      spell_canying: {
        type: "stonecard",
        stoneact: 1,
        career: "mage",
        enable(event2, player2) {
          return player2.hasFellow();
        },
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.side == player2.side;
        },
        selectTarget: -1,
        multitarget: true,
        multiline: true,
        fullimage: true,
        content() {
          var cards = [];
          for (var i = 0; i < targets.length; i++) {
            if (lib.card[targets[i].name + "_stonecharacter"]) {
              cards.push(game.createCard(targets[i].name + "_stonecharacter"));
            }
          }
          player.gain(cards, "gain2");
        },
        ai: {
          order: 2,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_laojiuhuoba: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 2,
        career: "mage",
        filterTarget: true,
        content() {
          target.damage("fire");
          if (player.deckCards) {
            player.deckCards.push(game.createCard("spell_chirehuoba"));
          }
        },
        ai: {
          order: 7,
          value: 4,
          useful: 4,
          result: {
            target: -1
          },
          tag: {
            damage: 1,
            natureDamage: 1,
            fireDamage: 1
          }
        }
      },
      spell_chirehuoba: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 2,
        career: "mage",
        stonehidden: true,
        filterTarget: true,
        content() {
          target.damage(2, "fire");
        },
        ai: {
          order: 7,
          value: 6,
          useful: 6,
          result: {
            target: -2
          },
          tag: {
            damage: 2,
            natureDamage: 2,
            fireDamage: 2
          }
        }
      },
      spell_hanbingpingzhang: {
        type: "stonecard",
        stoneact: 1,
        career: "mage",
        enable: true,
        fullimage: true,
        filterTarget: true,
        content() {
          if (target.maxHp < 2) {
            target.maxHp = 2;
          }
          if (target.hp < 2) {
            target.hp = 2;
            target.update();
          }
          target.addSkill("mage_hanbingpingzhang");
        },
        ai: {
          order: 1,
          value: 3,
          useful: 3,
          result: {
            target(player2, target2) {
              if (target2.hp <= 2) {
                return 3 - target2.hp;
              }
              return 0;
            }
          }
        }
      },
      spell_aoshufeidan: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return player2.getEnemy().countFellow() > 0;
        },
        stoneact: 2,
        career: "mage",
        filterTarget(card2, player2, target2) {
          return target2.side != player2.side && target2.isMin();
        },
        selectTarget: -1,
        multitarget: true,
        multiline: true,
        content() {
          "step 0";
          if (!targets.length) {
            event.finish();
            return;
          }
          var map = [];
          for (var i = 0; i < targets.length; i++) {
            map.push(0);
          }
          for (var i = 0; i < 3; i++) {
            map[Math.floor(Math.random() * map.length)]++;
          }
          event.num = 0;
          event.map = map;
          "step 1";
          if (event.num < targets.length) {
            if (event.map[event.num]) {
              targets[event.num].damage(event.map[event.num]);
            }
            event.num++;
            event.redo();
          }
        },
        ai: {
          order: 9,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1
          }
        }
      },
      spell_jingxiang: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return player2.canAddFellow();
        },
        stoneact: 2,
        career: "mage",
        selectTarget: -1,
        filterTarget(card2, player2, target2) {
          return player2 == target2;
        },
        content() {
          "step 0";
          if (player.canAddFellow()) {
            player.addFellowAuto("stone_jingxiang", false);
          }
          "step 1";
          if (player.canAddFellow()) {
            player.addFellowAuto("stone_jingxiang", false);
          }
        },
        ai: {
          order: 4,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_yanbaoshu: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 6,
        career: "mage",
        filterTarget: true,
        content() {
          var num = 4;
          if (!target.isMin()) {
            num = Math.min(4, target.hp);
          }
          target.damage(num, "fire");
        },
        ai: {
          order: 8,
          value: 4,
          useful: 4,
          result: {
            target: -2
          },
          tag: {
            damage: 2,
            natureDamage: 2,
            fireDamage: 2
          }
        }
      },
      spell_fengnu: {
        type: "stonecard",
        stoneact: 2,
        career: "shaman",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && !target2.hasSkill("shaman_fengnu");
        },
        content() {
          target.addSkill("shaman_fengnu");
        },
        ai: {
          order: 4,
          value: 4,
          useful: 4,
          result: {
            target(player2, target2) {
              if (target2.hasSkill("shaman_tuteng")) {
                return 0;
              }
              if (target2.hp > 1) {
                return target2.hp;
              }
              return 0;
            }
          }
        }
      },
      spell_shihuawuqi: {
        type: "stonecard",
        stoneact: 1,
        career: "shaman",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && !target2.hasSkill("shaman_shihuawuqi");
        },
        content() {
          target.addSkill("shaman_shihuawuqi");
        },
        ai: {
          order: 4,
          value: 4,
          useful: 4,
          result: {
            target(player2, target2) {
              if (target2.isTurnedOver()) {
                return 0;
              }
              var num = 0;
              if (target2.hasSkill("shaman_fengnu")) {
                num = 3;
              }
              if (target2.isMin()) {
                return target2.hp + num;
              }
              return 1.1;
            }
          }
        }
      },
      spell_xianzuzhaohuan: {
        type: "stonecard",
        stoneact: 2,
        career: "shaman",
        fullimage: true,
        enable: true,
        filterTarget(card2, player2, target2) {
          return !target2.isMin();
        },
        multitarget: true,
        multiline: true,
        selectTarget: -1,
        content() {
          "step 0";
          if (targets[0]) {
            var hs = targets[0].getCards("h", function(card2) {
              return get.type(card2) == "stonecharacter";
            });
            if (hs.length && targets[0].canAddFellow()) {
              targets[0].useCard(targets[0], hs.randomGet(), false).noActCount = true;
            }
          }
          "step 1";
          if (targets[1]) {
            var hs = targets[1].getCards("h", function(card2) {
              return get.type(card2) == "stonecharacter";
            });
            if (hs.length && targets[1].canAddFellow()) {
              targets[1].useCard(targets[1], hs.randomGet(), false).noActCount = true;
            }
          }
        },
        ai: {
          order: 9,
          value: 5,
          useful: 5,
          result: {
            player(player2) {
              var hs = player2.getCards("h", function(card2) {
                return get.type(card2) == "stonecharacter";
              });
              if (hs.length == 0) {
                return 0;
              }
              var enemy = player2.getEnemy();
              if (enemy.countCards("h") <= 1) {
                return 1;
              }
              var num = 0;
              for (var i = 0; i < hs.length; i++) {
                num += get.info(hs[i]).stoneact;
              }
              if (num / hs.length >= 3) {
                return 1;
              }
              return 0;
            }
          }
        }
      },
      spell_xianzuzhihun: {
        type: "stonecard",
        stoneact: 2,
        career: "shaman",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && !target2.hasSkill("shaman_xianzuzhihun");
        },
        content() {
          target.addSkill("shaman_xianzuzhihun");
        },
        ai: {
          order: 5,
          value: 4,
          useful: 4,
          result: {
            target(player2, target2) {
              if (lib.card[target2.name + "_stonecharacter"]) {
                return lib.card[target2.name + "_stonecharacter"].stoneact - 1;
              }
              return 0;
            }
          }
        }
      },
      spell_xianzuzhishi: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 0,
        career: "shaman",
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          player.drawDeck(2);
          player.addTempSkill("shaman_xianzuzhishi");
        },
        ai: {
          order: 10,
          result: {
            player: 1
          }
        }
      },
      spell_rongyanbaolie: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        career: "shaman",
        filterTarget: true,
        content() {
          "step 0";
          target.damage(3, "fire");
          "step 1";
          player.loseHp();
        },
        ai: {
          order: 8,
          value: 6,
          useful: 5,
          result: {
            target: -2
          },
          tag: {
            damage: 2,
            natureDamage: 2,
            fireDamage: 2
          }
        }
      },
      spell_shenshengxinxing: {
        type: "stonecard",
        stoneact: 5,
        career: "priest",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          if (player2.hasFellowSkill("priest_hunwu") || target2.side != player2.side) {
            return true;
          }
          return target2.isDamaged();
        },
        selectTarget: -1,
        content() {
          var num = 1;
          if (player.hasFellowSkill("stone_shenyou")) {
            num = 2;
          }
          if (player.side == target.side) {
            if (player.hasFellowSkill("priest_hunwu")) {
              target.loseHp(num);
            } else {
              target.recover(num);
            }
          } else {
            target.damage();
          }
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              if (player2.hasFellowSkill("priest_hunwu")) {
                return -1;
              }
              if (player2.side == target2.side) {
                return 1;
              }
              return -1;
            }
          },
          tag: {
            damage: 1,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_shengguangzhadan: {
        type: "stonecard",
        stoneact: 2,
        career: "priest",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.countCards("h") > 0;
        },
        selectTarget: -1,
        content() {
          var num = 1;
          target.damage(target.countCards("h") * num);
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return -Math.min(target2.countCards("h"), target2.hp);
            }
          },
          tag: {
            damage: 1,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_maizang: {
        type: "stonecard",
        stoneact: 3,
        career: "priest",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.side != player2.side;
        },
        content() {
          "step 0";
          target.die()._triggered = null;
          "step 1";
          if (player.deckCards) {
            player.deckCards.push(game.createCard(target.name + "_stonecharacter"));
          }
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return -target2.hp - target2.countCards("h") / 2;
            }
          }
        }
      },
      spell_xinlingshijie: {
        type: "stonecard",
        stoneact: 0,
        career: "priest",
        enable(event2, player2) {
          return player2.getEnemy().countCards("h") > 0;
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2 == player2.getEnemy();
        },
        selectTarget: -1,
        content() {
          var card2 = target.getCards("h").randomGet();
          if (card2) {
            player.gain(game.createCard(card2.name, card2.suit, card2.number, card2.nature), "draw");
          }
        },
        ai: {
          order: 9.5,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_naluzhiguang: {
        type: "stonecard",
        stoneact: 1,
        career: "priest",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          if (player2.hasFellowSkill("priest_hunwu")) {
            return true;
          }
          return target2.hp < target2.maxHp;
        },
        content() {
          "step 0";
          var num = 1;
          if (player.hasFellowSkill("stone_shenyou")) {
            num = 2;
          }
          if (player.hasFellowSkill("priest_hunwu")) {
            target.loseHp(num);
          } else {
            target.recover(num);
          }
          "step 1";
          if (target.hp < target.maxHp && player.canAddFellow()) {
            player.addFellowAuto("stone_shengguanghuwei");
          }
        },
        ai: {
          order: 7,
          value: 7,
          useful: 5,
          result: {
            player(player2, target2) {
              if (player2.hasFellowSkill("priest_hunwu")) {
                return 1;
              }
              if (target2.hp < target2.maxHp - 1) {
                return 2;
              }
              return 0;
            },
            target(player2, target2) {
              if (player2.hasFellowSkill("priest_hunwu")) {
                return -2;
              }
              return get.recoverEffect(target2, player2, target2);
            }
          }
        }
      },
      spell_zhiliaozhihuan: {
        type: "stonecard",
        stoneact: 0,
        career: "priest",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        selectTarget: -1,
        content() {
          var num = 3;
          if (player.hasFellowSkill("stone_shenyou")) {
            num = 6;
          }
          if (player.hasFellowSkill("priest_hunwu")) {
            target.loseHp(num);
          } else {
            target.recover(num);
          }
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              if (player2.hasFellowSkill("priest_hunwu")) {
                return -1;
              }
              return get.recoverEffect(target2, player2, target2);
            }
          }
        }
      },
      spell_nuxi: {
        type: "stonecard",
        stoneact: 3,
        career: "warrior",
        enable: true,
        fullimage: true,
        filterTarget: true,
        content() {
          target.damage();
          player.changeHujia(2);
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1
          }
        }
      },
      spell_dunpaimengji: {
        type: "stonecard",
        stoneact: 2,
        career: "warrior",
        enable(event2, player2) {
          return player2.hujia > 0;
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          target.damage(player.hujia);
        },
        ai: {
          order: 7.2,
          value: 5,
          useful: 5,
          result: {
            target: -1.5,
            tag: {
              damage: 1
            }
          }
        }
      },
      spell_zhansha: {
        type: "stonecard",
        stoneact: 1,
        career: "warrior",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.hp < target2.maxHp;
        },
        content() {
          target.die();
        },
        ai: {
          order: 8,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return -target2.hp - target2.countCards("h") / 2;
            }
          }
        }
      },
      spell_nuhuozhongshao: {
        type: "stonecard",
        stoneact: 0,
        career: "warrior",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          "step 0";
          target.damage();
          "step 1";
          if (target.isAlive()) {
            target.draw(2);
          }
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              if (target2.hp == 1) {
                return -1;
              }
              if (target2.hp >= 4) {
                return 1.5;
              }
              if (target2.hp >= 3 && target2.countCards("h") < target2.hp) {
                return 1;
              }
              return 0;
            }
          }
        }
      },
      spell_xuanfengzhan: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 2,
        career: "warrior",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        selectTarget: -1,
        content() {
          target.damage();
        },
        ai: {
          order: 9,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_juemingluandou: {
        type: "stonecard",
        stoneact: 4,
        career: "warrior",
        enable() {
          var num = 0;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin()) {
              num++;
              if (num >= 2) {
                return true;
              }
            }
          }
          return false;
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        selectTarget: -1,
        content() {
          "step 0";
          targets.randomRemove();
          targets.sort(lib.sort.seat);
          event.list = targets;
          "step 1";
          if (event.list.length) {
            event.list.shift().die();
            event.redo();
          }
        },
        ai: {
          order: 9,
          value: 5,
          useful: 5,
          result: {
            target: -2
          }
        }
      },
      spell_lierenyinji: {
        type: "stonecard",
        stoneact: 0,
        career: "hunter",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.maxHp > 1;
        },
        content() {
          target.loseMaxHp(target.maxHp - 1);
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return 1 - target2.hp;
            }
          }
        }
      },
      spell_kuaisusheji: {
        type: "stonecard",
        stoneact: 2,
        career: "hunter",
        enable: true,
        fullimage: true,
        filterTarget: true,
        content() {
          target.damage();
          player.draw();
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1
          }
        }
      },
      spell_guanmenfanggou: {
        type: "stonecard",
        stoneact: 2,
        career: "hunter",
        enable(event2, player2) {
          return player2.getEnemy().countFellow() > 0 && player2.canAddFellow();
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          "step 0";
          event.num = player.getEnemy().countFellow();
          "step 1";
          if (player.canAddFellow() && event.num--) {
            player.addFellowAuto("stone_liegou");
            event.redo();
          }
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target: 1
          }
        }
      },
      spell_zhaohuanchongwu: {
        type: "stonecard",
        stoneact: 2,
        career: "hunter",
        enable(event2, player2) {
          return player2.canAddFellow();
        },
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          player.addFellowAuto(lib.beastList.randomGet());
        },
        ai: {
          order: 6,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_zidanshangtang: {
        type: "stonecard",
        stoneact: 1,
        career: "hunter",
        enable: true,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          var list = ["spell_lierenyinji", "spell_guanmenfanggou", "spell_duochongsheji", "spell_kuaisusheji", "spell_zhaohuanchongwu"];
          player.gain(game.createCard(list.randomGet()), "draw");
          player.addTempSkill("hunter_zidanshangtang");
        },
        ai: {
          order: 7.5,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_duochongsheji: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side != player2.side) {
              return true;
            }
          }
          return false;
        },
        stoneact: 4,
        career: "hunter",
        notarget: true,
        content() {
          "step 0";
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side != player.side) {
              list.push(game.players[i]);
            }
          }
          if (list.length) {
            list = list.randomGets(2);
            list.sort(lib.sort.seat);
          }
          event.list = list;
          "step 1";
          if (event.list.length) {
            var current = event.list.shift();
            player.line(current);
            current.damage(2);
            event.redo();
          }
        },
        ai: {
          order: 5,
          result: {
            player: 1
          }
        }
      },
      spell_liliangdaijia: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 1,
        career: "warlock",
        filterTarget(card2, player2, target2) {
          return target2.side == player2.side && target2.isMin();
        },
        content() {
          target.draw(4);
          target.hp = 5;
          target.maxHp = 5;
          target.update();
          target.addSkill("stone_zibao");
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              if (target2.hasSkill("warlock_yongsheng")) {
                return 2;
              }
              if (target2.hp == 1 && target2.countCards("h") <= 2) {
                return 1;
              }
              return 0;
            }
          }
        }
      },
      spell_xiaoguibaopo: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        career: "warlock",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          "step 0";
          event.num = Math.ceil(Math.random() * 3);
          target.damage(event.num);
          "step 1";
          if (player.canAddFellow() && event.num--) {
            player.addFellowAuto("stone_xiaogui");
            event.redo();
          }
        },
        ai: {
          order: 6,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1
          }
        }
      },
      spell_emozhinu: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 4,
        career: "warlock",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        selectTarget: -1,
        content() {
          target.damage(2);
        },
        ai: {
          order: 9,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_anyinglieyan: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        career: "warlock",
        filterTarget(card2, player2, target2) {
          return target2.side == player2.side && target2.isMin();
        },
        content() {
          "step 0";
          target.die({ source: player });
          event.num = target.hp;
          "step 1";
          event.list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side != player.side) {
              event.list.push(game.players[i]);
            }
          }
          event.list.sort(lib.sort.seat);
          "step 2";
          if (event.list.length) {
            event.list.shift().damage(event.num);
            event.redo();
          }
        },
        ai: {
          order: 8,
          value: 5,
          useful: 5,
          result: {
            player(player2, target2) {
              if (player2 == target2) {
                return -10;
              }
              var list = [];
              var maxHp = 0;
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].isMin() && game.players[i].side != player2.side) {
                  list.push(game.players[i]);
                  if (game.players[i].hp > maxHp) {
                    maxHp = game.players[i].hp;
                  }
                }
              }
              if (list.length < 2) {
                return 0;
              }
              if (list.length == 2 && target2.hp >= 4) {
                return 0;
              }
              if (target2.hp > maxHp) {
                return 1;
              }
              return target2.hp;
            }
          }
        }
      },
      spell_xishengqiyue: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 0,
        career: "warlock",
        filterTarget(card2, player2, target2) {
          if (!target2.isMin()) {
            return false;
          }
          if (ui.selected.targets.length) {
            return target2.side != ui.selected.targets[0].side;
          }
          return true;
        },
        selectTarget: 2,
        multitarget: true,
        multiline: true,
        content() {
          targets.sort(lib.sort.seat);
          for (var i = 0; i < targets.length; i++) {
            targets[i].die();
          }
        },
        ai: {
          result: {
            target(player2, target2) {
              if (ui.selected.targets.length && target2.hp < ui.selected.targets[0].hp) {
                return 1;
              }
              return -1;
            }
          },
          order: 6
        }
      },
      spell_zuzhou: {
        type: "stonecard",
        enable: true,
        stoneact: 1,
        fullimage: true,
        career: "warlock",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          target.turnOver();
          player.draw();
        },
        ai: {
          order: 6,
          result: {
            target(player2, target2) {
              if (target2.isTurnedOver()) {
                return 1;
              }
              return -1;
            }
          }
        }
      },
      spell_yexingchengzhang: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return !player2.hasSkill("druid_yexingchengzhang") && !player2.isMin();
        },
        stoneact: 2,
        career: "druid",
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          player.addSkill("druid_yexingchengzhang");
        },
        ai: {
          order: 2,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_ziranzhili: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return player2.canAddFellow();
        },
        stoneact: 4,
        career: "druid",
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          "step 0";
          event.num = 3;
          "step 1";
          if (player.canAddFellow() && event.num--) {
            player.addFellowAuto("stone_shuren");
            event.redo();
          }
        },
        ai: {
          order: 6,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_yemanpaoxiao: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return !player2.hasSkill("spell_yemanpaoxiao");
        },
        stoneact: 2,
        career: "druid",
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          player.addTempSkill("spell_yemanpaoxiao", { player: "phaseBegin" });
        },
        ai: {
          order: 1,
          value: 5,
          useful: 5,
          result: {
            player(player2) {
              if (player2.countFellow() >= 2) {
                return 1;
              }
              return 0;
            }
          }
        }
      },
      spell_hengsao: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 4,
        career: "druid",
        filterTarget(card2, player2, target2) {
          return target2.side != player2.side;
        },
        content() {
          "step 0";
          event.list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != target && game.players[i].side == target.side) {
              event.list.push(game.players[i]);
            }
          }
          target.damage(2);
          "step 1";
          if (event.list.length) {
            event.list.shift().damage();
            event.redo();
          }
        },
        ai: {
          order: 9,
          value: 5,
          useful: 5,
          result: {
            target: -2
          },
          tag: {
            damage: 1
          }
        }
      },
      spell_wuyashenxiang: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 1,
        career: "druid",
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          "step 0";
          player.chooseControl("\u6CD5\u672F\u724C", "\u968F\u4ECE\u724C").ai = function() {
            return Math.random() < 0.5 ? "\u6CD5\u672F\u724C" : "\u968F\u4ECE\u724C";
          };
          "step 1";
          var list = [];
          var bool = result.control == "\u6CD5\u672F\u724C";
          for (var i in lib.card) {
            if (lib.card[i].stonehidden) {
              continue;
            }
            if (bool) {
              if (lib.card[i].type == "stonecard") {
                list.push(i);
              }
            } else {
              if (lib.card[i].type == "stonecharacter") {
                list.push(i);
              }
            }
          }
          list = list.randomGets(3);
          var cards = [];
          for (var i = 0; i < list.length; i++) {
            cards.push(game.createCard(list[i]));
          }
          player.chooseCardButton(cards, "\u9009\u62E9\u4E00\u5F20\u52A0\u5165\u624B\u724C", true);
          "step 2";
          player.gain(result.links, "draw");
        },
        ai: {
          order: 2,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_huotigenxu: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 1,
        career: "druid",
        filterTarget: true,
        selectTarget: [0, 1],
        notarget: true,
        multitarget: true,
        targetprompt: ["\u9020\u62101\u70B9\u4F24\u5BB3"],
        content() {
          "step 0";
          if (targets.length) {
            targets[0].damage();
            event.finish();
          } else {
            event.num = 2;
          }
          "step 1";
          if (player.canAddFellow() && event.num--) {
            player.addFellowAuto("stone_shumiao");
            event.redo();
          }
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target: -1
          },
          tag: {
            damage: 1
          }
        }
      },
      spell_cigu: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 2,
        career: "rogue",
        filterTarget: true,
        content() {
          "step 0";
          if (player.countCards("e")) {
            player.chooseToDiscard("e", "\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u533A\u5185\u7684\u724C\u4EE4\u4F24\u5BB3+1\uFF1F").ai = function(card2) {
              return 7 - get.value(card2);
            };
          } else {
            event.goto(2);
          }
          "step 1";
          if (result.bool) {
            event.add = true;
          }
          "step 2";
          if (event.add) {
            target.damage(2);
          } else {
            target.damage();
          }
          player.storage.spell_cigu = false;
        },
        ai: {
          order: 8,
          value: 6,
          useful: 6,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1
          }
        }
      },
      spell_sijidaifa: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return !player2.hasSkill("spell_sijidaifa");
        },
        stoneact: 0,
        career: "rogue",
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          player.addSkill("spell_sijidaifa");
        },
        ai: {
          order: 9,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_daoshan: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        career: "rogue",
        filterTarget(card2, player2, target2) {
          return target2.side != player2.side && target2.isMin();
        },
        selectTarget: -1,
        content() {
          target.damage();
        },
        contentAfter() {
          player.drawDeck();
        },
        ai: {
          order: 8,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_jianrenluanwu: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return player2.getEquip(1) ? true : false;
        },
        stoneact: 2,
        career: "rogue",
        filterTarget(card2, player2, target2) {
          return target2.side != player2.side;
        },
        selectTarget: -1,
        contentBefore() {
          player.discard(player.getEquip(1));
        },
        content() {
          if (typeof player.storage.spell_modaoyou == "number") {
            target.damage(player.storage.spell_modaoyou + 1);
          } else {
            target.damage();
          }
          player.unmarkSkill("spell_modaoyou");
        },
        contentAfter() {
          player.storage.spell_modaoyou = 0;
        },
        ai: {
          order: 8,
          value: 6,
          useful: 6,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_cisha: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 4,
        career: "rogue",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          target.die({ source: player });
        },
        ai: {
          order: 8.8,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return -target2.hp - target2.countCards("h") / 2;
            }
          }
        }
      },
      spell_modaoyou: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 2,
        career: "rogue",
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          player.markSkill("spell_modaoyou");
          if (typeof player.storage.spell_modaoyou != "number") {
            player.storage.spell_modaoyou = 1;
          } else {
            player.storage.spell_modaoyou++;
          }
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side == player.side) {
              list.push(game.players[i]);
            }
          }
          if (list.length) {
            game.asyncDraw([player, list.randomGet()], 2);
          } else {
            player.draw(2);
          }
        },
        ai: {
          order: 1,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_fengxian: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        career: "paladin",
        filterTarget(card2, player2, target2) {
          return target2.side != player2.side;
        },
        selectTarget: -1,
        content() {
          target.damage();
        },
        ai: {
          order: 8,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_fuchouzhinu: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return player2.getEnemy().countFellow() > 0;
        },
        stoneact: 4,
        career: "paladin",
        filterTarget(card2, player2, target2) {
          return target2.side != player2.side && target2.isMin();
        },
        selectTarget: -1,
        multitarget: true,
        multiline: true,
        content() {
          "step 0";
          if (!targets.length) {
            event.finish();
            return;
          }
          var map = [];
          for (var i = 0; i < targets.length; i++) {
            map.push(0);
          }
          for (var i = 0; i < 5; i++) {
            map[Math.floor(Math.random() * map.length)]++;
          }
          event.num = 0;
          event.map = map;
          "step 1";
          if (event.num < targets.length) {
            if (event.map[event.num]) {
              targets[event.num].damage(event.map[event.num]);
            }
            event.num++;
            event.redo();
          }
        },
        ai: {
          order: 9,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1
          }
        }
      },
      spell_liliangzhufu: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 1,
        career: "paladin",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          target.draw(2);
        },
        ai: {
          order: 6,
          value: 5,
          useful: 5,
          result: {
            target: 1
          }
        }
      },
      spell_shengliaoshu: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        career: "paladin",
        filterTarget: true,
        content() {
          target.recover(2);
          target.draw(2);
        },
        ai: {
          order: 4,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return 1 + target2.maxHp - target2.hp;
            }
          }
        }
      },
      spell_zuozhandongyuan: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return player2.canAddFellow();
        },
        stoneact: 3,
        career: "paladin",
        notarget: true,
        content() {
          "step 0";
          if (player.canAddFellow()) {
            player.addFellowAuto("stone_xinbing");
          }
          "step 1";
          if (player.canAddFellow()) {
            player.addFellowAuto("stone_xinbing");
          }
          "step 2";
          var equip1 = get.cardPile(function(card2) {
            return get.subtype(card2) == "equip1";
          });
          if (!equip1) {
            equip1 = game.createCard("qingnang");
          }
          player.equip(equip1);
        },
        ai: {
          order: 8.5,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_fennuzhichui: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 2,
        career: "paladin",
        filterTarget: true,
        content() {
          target.damage();
          player.drawDeck();
        },
        ai: {
          order: 8,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1
          }
        }
      },
      spell_lianhuanbaolie: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 1,
        career: "shaman",
        filterTarget: true,
        content() {
          target.damage(Math.ceil(Math.random() * 2), "thunder");
        },
        ai: {
          order: 8,
          value: 5,
          useful: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1,
            natureDamage: 1,
            thunderDamage: 1
          }
        }
      },
      spell_shandianfengbao: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        career: "shaman",
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.side != player2.side;
        },
        selectTarget: -1,
        content() {
          target.damage(Math.ceil(Math.random() * 2), "thunder");
        },
        ai: {
          order: 9,
          useful: 5,
          value: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1,
            natureDamage: 1,
            thunderDamage: 1,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_yaoshu: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 1,
        career: "shaman",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          target.clearSkills(true);
          target.init("stone_qingwa");
          target.noPhaseDelay = true;
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return -target2.hp;
            }
          }
        }
      },
      spell_shixue: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 4,
        career: "shaman",
        selectTarget: -1,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.side == player2.side;
        },
        multitarget: true,
        multiline: true,
        content() {
          game.asyncDraw(targets, 2);
        },
        ai: {
          order: 5,
          value: 5,
          useful: 5,
          result: {
            target: 2
          },
          tag: {
            multitarget: 1
          }
        }
      },
      spell_yexinglanghun: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return player2.canAddFellow();
        },
        stoneact: 4,
        career: "shaman",
        notarget: true,
        content() {
          "step 0";
          if (player.canAddFellow()) {
            player.addFellowAuto("stone_youlinglang");
          }
          "step 1";
          if (player.canAddFellow()) {
            player.addFellowAuto("stone_youlinglang");
          }
        },
        ai: {
          order: 9,
          value: 5,
          useful: 5,
          result: {
            player: 1
          }
        }
      },
      spell_chazhuangshandian: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side != player2.side) {
              return true;
            }
          }
          return false;
        },
        stoneact: 2,
        career: "shaman",
        notarget: true,
        content() {
          "step 0";
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side != player.side) {
              list.push(game.players[i]);
            }
          }
          if (list.length) {
            list = list.randomGets(2);
            list.sort(lib.sort.seat);
          }
          event.list = list;
          "step 1";
          if (event.list.length) {
            var current = event.list.shift();
            player.line(current, "thunder");
            current.damage("thunder");
            event.redo();
          }
        },
        ai: {
          order: 5,
          result: {
            player: 1
          }
        }
      },
      spell_hanbingjian: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 2,
        career: "mage",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          "step 0";
          target.damage(2);
          "step 1";
          if (target.isAlive() && !target.isTurnedOver()) {
            target.turnOver();
          }
        },
        ai: {
          order: 8,
          value: 5,
          useful: 5,
          result: {
            target: -1
          },
          tag: {
            damage: 2
          }
        }
      },
      spell_huoqiushu: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 4,
        career: "mage",
        filterTarget: true,
        content() {
          var num = 3;
          if (!target.isMin()) {
            num = Math.min(3, target.hp);
          }
          target.damage(num, "fire");
        },
        ai: {
          order: 8,
          value: 5,
          useful: 5,
          result: {
            target: -2
          },
          tag: {
            damage: 2,
            natureDamage: 2,
            fireDamage: 2
          }
        }
      },
      spell_lieyanfengbao: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 5,
        career: "mage",
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.side != player2.side;
        },
        selectTarget: -1,
        content() {
          target.damage(2);
        },
        ai: {
          order: 9,
          useful: 5,
          value: 5,
          result: {
            target: -2
          },
          tag: {
            damage: 2,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_bianxingshu: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 1,
        career: "mage",
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          target.clearSkills();
          target.init("stone_mianyang");
        },
        ai: {
          order: 7,
          value: 5,
          useful: 5,
          result: {
            target(player2, target2) {
              return -target2.hp;
            }
          }
        }
      },
      spell_aoshuzhihui: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 1,
        career: "mage",
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        selectTarget: -1,
        content() {
          player.drawDeck(2);
        },
        ai: {
          order: 0.5,
          result: {
            player: 1
          }
        }
      },
      spell_baofengxue: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 4,
        career: "mage",
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.side != player2.side;
        },
        selectTarget: -1,
        content() {
          "step 0";
          target.damage();
          "step 1";
          if (target.isAlive()) {
            target.turnOver();
          }
        },
        ai: {
          order: 9,
          useful: 5,
          value: 5,
          result: {
            target: -1.5
          },
          tag: {
            damage: 1,
            multitarget: 1,
            multineg: 1
          }
        }
      },
      spell_chenmo: {
        type: "stonecard",
        enable: true,
        stoneact: 2,
        fullimage: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && (target2.maxHp > 1 || target2.countCards("he") > 0);
        },
        content() {
          "step 0";
          target.discard(target.getCards("he"));
          "step 1";
          if (target.maxHp > 2) {
            target.loseMaxHp(target.maxHp - 2);
          }
        },
        ai: {
          result: {
            target(player2, target2) {
              return Math.min(0, 2 - target2.hp) - target2.countCards("h") / 2;
            }
          },
          order: 7
        }
      },
      spell_morizaihuo: {
        fullimage: true,
        type: "stonecard",
        enable: true,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        selectTarget: -1,
        multiline: true,
        multitarget: true,
        content() {
          "step 0";
          targets.sort(lib.sort.seat);
          event.list = targets;
          "step 1";
          if (event.list.length) {
            event.list.shift().die();
            event.redo();
          }
          "step 2";
          player.recover(2);
        },
        stoneact: 5,
        ai: {
          order: 9,
          result: {
            target: -1,
            player(player2) {
              if (player2.hp < player2.maxHp) {
                return 1;
              }
              return 0;
            }
          }
        }
      },
      spell_shengerpingdeng: {
        fullimage: true,
        type: "stonecard",
        enable: true,
        stoneact: 2,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.maxHp > 1;
        },
        selectTarget: -1,
        content() {
          target.loseMaxHp(target.maxHp - 1);
        },
        ai: {
          order: 9.1,
          result: {
            target(player2, target2) {
              if (target2.hp > 1) {
                return -1;
              }
              if (target2.maxHp > 1) {
                return -0.1;
              }
              return 0;
            }
          }
        }
      },
      spell_jingshenkongzhi: {
        fullimage: true,
        type: "stonecard",
        enable(event2, player2) {
          if (player2.isMin()) {
            return false;
          }
          return player2.canAddFellow();
        },
        stoneact: 6,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.side != player2.side;
        },
        content() {
          target.getLeader().removeFellow(target);
          target.side = player.side;
          player.addFellow(target);
          if (!target.isTurnedOver()) {
            target.turnOver();
          }
        },
        ai: {
          order: 9.5,
          result: {
            target(player2, target2) {
              return -target2.hp;
            }
          }
        }
      },
      spell_anyingkuangluan: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          if (player2.isMin()) {
            return false;
          }
          return player2.canAddFellow();
        },
        stoneact: 4,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.side != player2.side && target2.countCards("h") <= 1;
        },
        content() {
          target.getLeader().removeFellow(target);
          target.side = player.side;
          player.addFellow(target);
          target.addSkill("spell_anyingkuangluan_die");
        },
        ai: {
          order: 9.5,
          result: {
            target(player2, target2) {
              return -target2.hp;
            }
          }
        }
      },
      spell_binghuan: {
        fullimage: true,
        type: "stonecard",
        enable: true,
        stoneact: 1,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        selectTarget: -1,
        content() {
          target.turnOver();
        },
        ai: {
          order: 7,
          result: {
            target(player2, target2) {
              if (target2.isTurnedOver()) {
                return 1;
              }
              return -1;
            }
          }
        }
      },
      spell_zhiliaozhichu: {
        fullimage: true,
        type: "stonecard",
        enable: true,
        stoneact: 1,
        filterTarget(card2, player2, target2) {
          return target2.isMin() && target2.side == player2.side && (!target2.hasSkill("lschaofeng") || target2.hp < target2.maxHp);
        },
        content() {
          if (target.hp < target.maxHp) {
            target.recover(target.maxHp - target.hp);
          }
          target.addSkill("lschaofeng");
          target.markSkill("lschaofeng");
          game.log(target, "\u83B7\u5F97\u4E86\u5632\u8BBD");
          target.popup("\u5632\u8BBD");
        },
        ai: {
          order: 2,
          result: {
            target(player2, target2) {
              return target2.maxHp - target2.hp;
            }
          }
        }
      },
      spell_wangzhezhufu: {
        fullimage: true,
        type: "stonecard",
        enable: true,
        stoneact: 4,
        filterTarget(card2, player2, target2) {
          return target2.isMin();
        },
        content() {
          target.maxHp += 2;
          target.hp += 2;
          target.update();
          target.draw(2);
        },
        ai: {
          order: 7,
          result: {
            target(player2, target2) {
              return Math.max(1, 10 - target2.hp);
            }
          }
        }
      },
      spell_diyulieyan: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 2,
        filterTarget: true,
        selectTarget: -1,
        multitarget: true,
        multiline: true,
        content() {
          targets.sort(lib.sort.seat);
          for (var i = 0; i < targets.length; i++) {
            targets[i].loseHp();
          }
          ui.clear();
        },
        ai: {
          order: 9,
          result: {
            target: -1
          }
        }
      },
      spell_zhiliaoshui: {
        type: "stonecard",
        fullimage: true,
        enable(event2, player2) {
          return player2.hp < player2.maxHp;
        },
        savable: true,
        stoneact: 2,
        selectTarget: -1,
        filterTarget(card2, player2, target2) {
          return target2 == player2;
        },
        content() {
          if (target.isDying()) {
            target.recover();
          } else {
            target.recover(2);
          }
        },
        ai: {
          order: 8,
          value: 6,
          useful: 6,
          result: {
            target: 1
          }
        }
      },
      spell_yanmie: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 3,
        selectTarget: -1,
        filterTarget(card2, player2, target2) {
          return target2 == player2.getEnemy();
        },
        content() {
          "step 0";
          var targets2 = [player, target];
          event.cards = [targets2[0].getCards("e"), targets2[1].getCards("e")];
          targets2[0].lose(event.cards[0], ui.special);
          targets2[1].lose(event.cards[1], ui.special);
          if (event.cards[0].length) {
            targets2[0].$give(event.cards[0], targets2[1]);
          }
          if (event.cards[1].length) {
            targets2[1].$give(event.cards[1], targets2[0]);
          }
          "step 1";
          var targets2 = [player, target];
          for (var i = 0; i < event.cards[1].length; i++) {
            targets2[0].equip(event.cards[1][i]);
          }
          for (var i = 0; i < event.cards[0].length; i++) {
            targets2[1].equip(event.cards[0][i]);
          }
          "step 2";
          var dh = target.countCards("h") - player.countCards("h");
          if (dh > 0) {
            player.draw(dh);
          }
        },
        ai: {
          order: 7,
          value: 1,
          useful: 1,
          result: {
            target(player2, target2) {
              var ne1 = target2.countCards("e"), ne2 = player2.countCards("e");
              var nh1 = target2.countCards("h"), nh2 = player2.countCards("h");
              if (nh1 < nh2) {
                nh1 = nh2;
              }
              if (ne2 - ne1 < nh1 - nh2 + ne1 - ne2) {
                return -1;
              }
              return 0;
            }
          }
        }
      },
      spell_xiaoshi: {
        type: "stonecard",
        fullimage: true,
        enable: true,
        stoneact: 2,
        selectTarget: -1,
        filterTarget(card2, player2, target2) {
          return target2 == player2.getEnemy();
        },
        content() {
          "step 0";
          target.gain(target.getCards("e"), "gain2");
          "step 1";
          var dh = target.countCards("h") - player.countCards("h");
          if (dh > 0) {
            target.discard(target.getCards("h").randomGets(dh));
          }
        },
        ai: {
          order: 1,
          value: 1,
          useful: 1,
          result: {
            target(player2, target2) {
              if (target2.countCards("he") >= player2.countCards("h")) {
                return -1;
              }
              return 0;
            }
          }
        }
      }
    },
    skill: {
      stone_mieshi: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player2) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player) {
              list.push(game.players[i]);
            }
          }
          list.sort(lib.sort.seat);
          event.list = list;
          "step 1";
          if (event.list.length) {
            var current = event.list.shift();
            current.damage(2, "fire");
            player.line(current, "fire");
            event.redo();
          }
          "step 2";
          var target2 = player.getLeader();
          var hs = target2.getCards("h");
          if (hs.length) {
            target2.discard(hs);
          }
          game.delay();
        }
      },
      stone_fushi: {
        trigger: { source: "fellow" },
        forced: true,
        unique: false,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side && game.players[i].isDamaged()) {
              return true;
            }
          }
          return false;
        },
        content() {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player.side && game.players[i].isDamaged()) {
              list.push(game.players[i]);
              game.players[i].recover(game.players[i].maxHp);
            }
          }
          player.line(list, "green");
        }
      },
      stone_shixu: {
        trigger: { source: "fellow" },
        forced: true,
        unique: false,
        filter(event2, player2) {
          return _status.currentPhase == player2.getLeader();
        },
        content() {
          var target2 = player.getLeader();
          target2.actused -= 4;
          target2.updateActCount();
          player.line(target2, "green");
        }
      },
      stone_mowang: {
        trigger: { global: "damageBegin" },
        forced: true,
        filter(event2, player2) {
          return event2.source && event2.source != player2 && player2.side == event2.source.side && event2.notLink() && event2.card && get.type(event2.card) == "stonecard";
        },
        content() {
          if (trigger.player.isMin()) {
            trigger.num += 4;
          } else {
            trigger.num += 2;
          }
        },
        ai: {
          threaten: 1.6
        }
      },
      shaman_fali: {
        trigger: { global: "damageBegin" },
        forced: true,
        filter(event2, player2) {
          return event2.source && event2.source != player2 && event2.source == player2.getLeader() && event2.notLink() && event2.card && get.type(event2.card) == "stonecard";
        },
        content() {
          trigger.num++;
        },
        ai: {
          threaten: 1.3
        }
      },
      stone_zhiyin: {
        trigger: { global: "useCard" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return get.type(event2.card) == "stonecard" && event2.player == player2.getLeader();
        },
        content() {
          trigger.player.gain(game.createCard("spell_huoqiushu"), "gain2");
        },
        ai: {
          threaten: 1.5
        }
      },
      stone_bianshen: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return player2.getLeader().career == "warlock";
        },
        content() {
          "step 0";
          var target2 = player.getLeader();
          if (target2.name == "stone_jialakesix") {
            target2.hp = target2.maxHp;
            target2.update();
            target2.actused -= 6;
            target2.updateActCount();
            target2.storage.stone_lianyu++;
          } else {
            if (target2.name2) {
              target2.storage.stone_lianyu = 1;
            } else {
              target2.storage.stone_lianyu = 0;
            }
            target2.init("stone_jialakesix");
            game.addVideo("reinit2", target2, "stone_jialakesix");
          }
          target2.syncStorage("stone_lianyu");
          game.delay();
          "step 1";
          player.die()._triggered = null;
        }
      },
      stone_jinu: {
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        filter(event2, player2) {
          return player2.isDamaged();
        },
        content() {
          trigger.num += 2;
        },
        ai: {
          threaten(player2, target2) {
            if (target2.hp < target2.maxHp) {
              return 2;
            }
            return 0.5;
          },
          maixie: true,
          effect: {
            target(card2, player2, target2) {
              if (target2.maxHp <= 3) {
                return;
              }
              if (get.tag(card2, "damage")) {
                if (target2.hp == target2.maxHp) {
                  return [0, 1];
                }
              }
              if (get.tag(card2, "recover") && player2.hp >= player2.maxHp - 1) {
                return [0, 0];
              }
            }
          }
        }
      },
      stone_lianyu: {
        mark: true,
        intro: {
          content(storage) {
            return "\u5730\u72F1\u706B\u7684\u521D\u59CB\u624B\u724C\u6570\u548C\u4F53\u529B\u503C\u4E3A" + (storage + 2);
          }
        },
        ai: {
          threaten(player2, target2) {
            return 1 + target2.storage.stone_lianyu;
          }
        }
      },
      stone_lianji: {
        trigger: { global: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return event2.player.side == player2.side && event2.source != player2;
        },
        content() {
          player.maxHp++;
          player.hp++;
          player.update();
          player.draw();
        },
        ai: {
          threaten: 2
        }
      },
      stone_shenyu: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          "step 0";
          var target2 = player.getLeader();
          var next = target2.chooseControl("\u53EC\u5524\u6811\u4EBA", "\u589E\u5F3A\u968F\u4ECE");
          next.prompt = "\u53EC\u5524\u4E24\u4E2A\u5632\u8BBD\u6811\u4EBA\uFF0C\u6216\u4EE4\u6240\u6709\u5176\u4ED6\u968F\u4ECE\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E24\u5F20\u724C";
          next.ai = function() {
            if (target2.countFellow() <= 2) {
              return "\u53EC\u5524\u6811\u4EBA";
            }
            return "\u589E\u5F3A\u968F\u4ECE";
          };
          "step 1";
          if (result.control == "\u589E\u5F3A\u968F\u4ECE") {
            var targets2 = player.getLeader().getFellow();
            targets2.remove(player);
            for (var i = 0; i < targets2.length; i++) {
              targets2[i].hp++;
              targets2[i].maxHp++;
              targets2[i].update();
            }
            game.asyncDraw(targets2, 2);
            event.finish();
          }
          "step 2";
          var target2 = player.getLeader();
          if (target2.canAddFellow()) {
            target2.addFellowAuto("stone_shurenxx");
          }
          "step 3";
          var target2 = player.getLeader();
          if (target2.canAddFellow()) {
            target2.addFellowAuto("stone_shurenxx");
          }
        }
      },
      stone_fuchou: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().addSkill("stone_fuchou2");
        }
      },
      stone_fuchou2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player.hasSkill("stone_fuchou");
        },
        content() {
          game.delay();
          player.removeSkill("stone_fuchou2");
          var targets2 = player.getEnemy().getFellow();
          if (targets2.length) {
            player.useCard(targets2, game.createCard("spell_fuchouzhinu"), false).noActCount = true;
          }
        }
      },
      stone_shenyou: {
        ai: {
          threaten: 1.6
        }
      },
      warlock_anyu: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          "step 0";
          var list = [];
          for (var i in lib.card) {
            if (lib.card[i].stonehidden) {
              continue;
            }
            if (lib.card[i].type == "stonecharacter" || lib.card[i].type) {
              if (lib.card[i].stoneact == 1) {
                list.push(i);
              }
            }
          }
          list = list.randomGets(3);
          var cards = [];
          for (var i = 0; i < list.length; i++) {
            cards.push(game.createCard(list[i]));
          }
          player.getLeader().chooseCardButton(cards, "\u9009\u62E9\u4E00\u5F20\u52A0\u5165\u624B\u724C", true);
          "step 1";
          player.getLeader().gain(result.links, "draw");
        }
      },
      warlock_zhaohuan: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().addSkill("warlock_zhaohuan2");
        },
        ai: {
          threaten: 0.9
        }
      },
      warlock_zhaohuan2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player.hasSkill("warlock_zhaohuan");
        },
        content() {
          game.delay();
          player.removeSkill("warlock_zhaohuan2");
          var hs = player.getCards("h", function(card2) {
            return get.type(card2) == "stonecharacter";
          });
          if (hs.length && player.canAddFellow()) {
            player.useCard(player, hs.randomGet(), false).noActCount = true;
          }
        }
      },
      warlock_huanmeng: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          var target2 = player.getLeader();
          var hs = target2.getCards("h");
          if (hs.length) {
            target2.discard(hs.randomGets(1));
          }
        }
      },
      warlock_tongku: {
        trigger: { source: "damageEnd" },
        unique: true,
        forced: true,
        filter(event2, player2) {
          return player2.getLeader().isDamaged();
        },
        content() {
          var target2 = player.getLeader();
          player.line(target2, "green");
          target2.recover();
        },
        ai: {
          threaten: 1.3
        }
      },
      warlock_tunshi: {
        trigger: { source: "fellow" },
        unique: true,
        forced: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side == player2.side && game.players[i] != player2) {
              return true;
            }
          }
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget(
            "\u541E\u566C\uFF1A\u4EE4\u4E00\u540D\u53CB\u65B9\u968F\u4ECE\u6B7B\u4EA1",
            function(card2, playerx, target3) {
              return player != target3 && target3.isMin() && target3.side == player.side;
            },
            true
          ).ai = function(target3) {
            return -target3.hp - target3.countCards("h") / 4;
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            game.delay();
            var target2 = result.targets[0];
            var hs = target2.getCards("h");
            if (hs.length) {
              player.gain(hs);
            }
            target2.$give(hs.length, player);
            player.hp += target2.hp;
            player.maxHp += target2.hp;
            player.update();
            target2.die();
          }
        }
      },
      warlock_shijie: {
        trigger: { global: "damageEnd" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return event2.player == player2.getLeader();
        },
        content() {
          player.maxHp++;
          player.hp++;
          player.update();
          player.draw();
        },
        ai: {
          threaten: 1.6
        }
      },
      warrior_heiyao: {
        trigger: { global: "phaseEnd" },
        forced: true,
        direct: true,
        filter(event2, player2) {
          return event2.player == player2.getLeader() && event2.player.canAddFellow();
        },
        content() {
          trigger.player.addFellowAuto("stone_shengjiachong");
        },
        ai: {
          threaten: 1.3
        }
      },
      warrior_fenyong: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return player2.getLeader().countCards("h", { type: "stonecharacter" }) > 0;
        },
        content() {
          player.addSkill("stone_chongfeng");
          if (player.isTurnedOver()) {
            player.turnOver();
          }
        }
      },
      warrior_peilian: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != player2 && game.players[i].isMin() && !game.players[i].hasSkill("lschaofeng")) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u966A\u7EC3\uFF1A\u4EE4\u4E00\u540D\u968F\u4ECE\u83B7\u5F97\u5632\u8BBD", function(card2, playerx, target2) {
            return player != target2 && target2.isMin() && !target2.hasSkill("lschaofeng");
          }).ai = function(target2) {
            return get.attitude(event.chooser, target2) * target2.hp;
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            result.targets[0].addSkill("lschaofeng");
          }
        }
      },
      warrior_chuanci: {
        trigger: { source: "damageEnd" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          var target2 = event2.player;
          if (target2.side == player2.side) {
            return false;
          }
          if (event2.parent.name == "warrior_chuanci") {
            return false;
          }
          if (!target2.isMin()) {
            return false;
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != target2 && game.players[i].isMin() && game.players[i].side != player2.side) {
              return true;
            }
          }
          return false;
        },
        content() {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != trigger.player && game.players[i].isMin() && game.players[i].side != player.side) {
              list.push(game.players[i]);
            }
          }
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2, "green");
            target2.damage(trigger.num);
          }
        }
      },
      warrior_zhifu: {
        trigger: { player: "damageEnd" },
        forced: true,
        unique: true,
        content() {
          var target2 = player.getEnemy();
          player.line(target2, "green");
          target2.damage();
        }
      },
      priest_puzhao: {
        trigger: { source: "fellow" },
        unique: true,
        forced: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side && game.players[i] != player2 && game.players[i].isMin()) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u666E\u7167\uFF1A\u9009\u62E9\u4E00\u540D\u5DF1\u65B9\u968F\u4ECE\u589E\u52A02\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650", function(card2, playerx, target2) {
            return player != target2 && player.side == target2.side && target2.isMin();
          }).ai = function(target2) {
            return get.attitude(event.chooser, target2) * Math.max(1, 10 - target2.hp);
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            result.targets[0].maxHp += 2;
            result.targets[0].hp += 2;
            result.targets[0].update();
          }
        }
      },
      priest_suoxiao: {
        trigger: { source: "fellow" },
        unique: true,
        forced: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != player2 && game.players[i].isMin() && game.players[i].maxHp > 1) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u7F29\u5C0F\uFF1A\u4EE4\u4E00\u540D\u968F\u4ECE\u51CF\u5C112\u70B9\u4F53\u529B\u4E0A\u9650", function(card2, playerx, target2) {
            return player != target2 && target2.isMin() && target2.maxHp > 1;
          }).ai = function(target2) {
            if (get.attitude(player, target2) >= 0) {
              return 0;
            }
            if (target2.hp == 1) {
              return 0.01;
            }
            if (target2.maxHp - target2.hp >= 2) {
              return 0.01;
            }
            if (target2.maxHp - target2.hp == 1) {
              if (target2.hp == 2) {
                return 1;
              }
              return 0.1;
            }
            switch (target2.hp) {
              case 1:
                return 0.01;
              case 2:
                return 1;
              case 3:
                return 2;
              case 4:
                return 1.5;
              case 5:
                return 1;
              default:
                return 0.8;
            }
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            result.targets[0].maxHp -= 2;
            if (result.targets[0].maxHp < 1) {
              result.targets[0].maxHp = 1;
            }
            result.targets[0].update();
          }
        }
      },
      priest_shixin: {
        trigger: { global: "useSkillAfter" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return event2.career && event2.player.side == player2.side;
        },
        content() {
          "step 0";
          var target2 = player.getLeader();
          target2.damage();
          player.line(target2, "green");
          "step 1";
          var target2 = player.getEnemy();
          target2.damage();
          player.line(target2, "green");
        }
      },
      priest_shengshui: {
        trigger: { player: "phaseBegin" },
        unique: true,
        forced: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side && game.players[i].isDamaged()) {
              return true;
            }
          }
        },
        content() {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player.side && game.players[i].isDamaged()) {
              list.push(game.players[i]);
            }
          }
          if (list.length) {
            var target2 = list.randomGet();
            target2.recover(2);
            player.line(target2, "green");
          }
        },
        ai: {
          threaten: 1.5
        },
        group: "priest_shengshui2"
      },
      priest_shengshui2: {
        trigger: { player: "phaseDrawBefore" },
        forced: true,
        popup: false,
        content() {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card2) {
              if (card2.name == "bingliang") {
                return [0, 0];
              }
            }
          },
          noPhaseDelay: 1
        }
      },
      priest_muguang: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return player2.getLeader().countCards("h", { type: "stonecharacter" }) > 0;
        },
        content() {
          player.maxHp++;
          player.hp++;
          player.update();
        }
      },
      hunter_mishi: {
        trigger: { global: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return event2.player.side == player2.side && event2.source != player2;
        },
        content() {
          player.draw();
        }
      },
      hunter_muyang: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return player2.getLeader().countFellow() > 1 && player2.getLeader().canAddFellow();
        },
        content() {
          var num = player.getLeader().countFellow() - 1;
          var list = [];
          for (var i in lib.character) {
            if (lib.character[i].isFellowInStoneMode && !lib.character[i].isHiddenInStoneMode && lib.character[i].extraModeData && lib.character[i].extraModeData[0] == num) {
              list.push(i);
            }
          }
          var target2 = player.getLeader();
          if (list.length) {
            target2.addFellowAuto(list.randomGet());
          }
        }
      },
      hunter_juji: {
        unique: true
      },
      hunter_dusha: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          "step 0";
          var list = [];
          var target2 = player.getLeader();
          for (var i = 0; i < target2.deckCards.length; i++) {
            if (get.type(target2.deckCards[i]) == "stonecharacter" && get.info(target2.deckCards[i]).stoneact == 1) {
              list.push(target2.deckCards[i]);
            }
          }
          if (list.length && target2.canAddFellow()) {
            target2.useCard(target2, list.randomGet(), false).noActCount = true;
          }
          "step 1";
          var list = [];
          var target2 = player.getEnemy();
          for (var i = 0; i < target2.deckCards.length; i++) {
            if (get.type(target2.deckCards[i]) == "stonecharacter" && get.info(target2.deckCards[i]).stoneact == 1) {
              list.push(target2.deckCards[i]);
            }
          }
          if (list.length && target2.canAddFellow()) {
            target2.useCard(target2, list.randomGet(), false).noActCount = true;
          }
        }
      },
      hunter_chuanlin: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          var list = [];
          var target2 = player.getLeader();
          for (var i = 0; i < target2.deckCards.length; i++) {
            if (get.type(target2.deckCards[i]) == "stonecharacter") {
              list.push(target2.deckCards[i]);
            }
          }
          if (list.length) {
            target2.gain(target2, list.randomGet(), "gain2");
          }
        }
      },
      hunter_zhanhuo: {
        global: "hunter_zhanhuo2",
        ai: {
          threaten: 1.8
        }
      },
      hunter_zhanhuo2: {
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        filter(event2, player2) {
          return player2.hasFellowSkill("hunter_zhanhuo", true) && player2.isMin();
        },
        content() {
          trigger.num += player.countFellowSkill("hunter_zhanhuo", true);
        }
      },
      rogue_jiaoyi: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          var target2 = player2.getLeader();
          return target2.countCards("e") > 0;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseToDiscard("\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\u4EE4" + get.translation(player) + "\u6478\u4E09\u5F20\u724C\uFF1F", "he", function(card2) {
            return get.type(card2) == "equip";
          }).ai = function(card2) {
            return 7 - get.value(card2);
          };
          "step 1";
          if (result.bool) {
            player.draw(3);
          }
        }
      },
      rogue_jielue: {
        trigger: { global: "equipEnd" },
        unique: true,
        forced: true,
        filter(event2, player2) {
          return event2.player.side == player2.side && get.subtype(event2.card) == "equip1";
        },
        content() {
          player.draw(2);
        },
        ai: {
          threaten: 1.3
        }
      },
      rogue_fusheng: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].hp > 1) {
              return true;
            }
          }
        },
        content() {
          var num = 1;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].hp > num) {
              num = game.players[i].hp;
            }
          }
          player.hp = num;
          player.maxHp = num;
          player.update();
        }
      },
      rogue_lifa: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          "step 0";
          var target2 = player.getLeader();
          if (target2.getEquip(1)) {
            target2 = target2.getEnemy();
            player.line(target2, "green");
            target2.damage();
          } else {
            player.line(target2, "green");
            var equip1 = get.cardPile(function(card2) {
              return get.subtype(card2) == "equip1";
            });
            if (!equip1) {
              equip1 = game.createCard("qingnang");
            }
            target2.equip(equip1);
          }
        }
      },
      rogue_shoudao: {
        trigger: { global: "phaseEnd" },
        forced: true,
        direct: true,
        filter(event2, player2) {
          return event2.player == player2.getLeader() && event2.player.countFellow() > 1;
        },
        content() {
          "step 0";
          var players = get.players();
          var targets2 = [];
          for (var i = 0; i < players.length; i++) {
            if (players[i].side == player.side && players[i].isMin() && players[i] != player) {
              targets2.push(players[i]);
            }
          }
          if (targets2.length) {
            var target2 = targets2.randomGet();
            player.logSkill("rogue_shoudao", target2);
            target2.maxHp++;
            target2.hp++;
            target2.update();
            target2.draw();
          }
        },
        ai: {
          threaten: 1.8
        }
      },
      rogue_duxing: {
        trigger: { global: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return event2.player.side != player2.side && !player2.hasSkill("qianxing");
        },
        content() {
          player.tempHide();
        }
      },
      paladin_moma: {
        global: "paladin_moma2",
        ai: {
          threaten: 1.5
        }
      },
      paladin_moma2: {
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        filter(event2, player2) {
          return player2.name == "stone_xinbing" && player2.hasFellowSkill("paladin_moma");
        },
        content() {
          trigger.num += player.countFellowSkill("paladin_moma");
        }
      },
      paladin_jinghua: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player2 && game.players[i].countCards("h") > 1) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player && game.players[i].countCards("h") > 1) {
              list.push(game.players[i]);
            }
          }
          list.sort(lib.sort.seat);
          event.list = list;
          "step 1";
          if (event.list.length) {
            var current = event.list.shift();
            current.damage(2);
            player.line(current, "green");
            event.redo();
          }
        }
      },
      paladin_tuxi: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          var leader = player2.getLeader();
          return leader.hp < leader.maxHp;
        },
        content() {
          "step 0";
          player.line(target2, "green");
          var target2 = player.getLeader();
          event.target = target2;
          target2.judge(function(card2) {
            return get.color(card2) == "red" ? 1 : 0;
          });
          "step 1";
          if (result.color == "red") {
            event.target.recover();
          }
        }
      },
      paladin_huashi: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player2 && (game.players[i].hp != 2 || game.players[i].maxHp != 2)) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u5316\u77F3\uFF1A\u4EE4\u4E00\u540D\u968F\u4ECE\u7684\u4F53\u529B\u503C\u53CA\u4F53\u529B\u4E0A\u9650\u53D8\u4E3A2", function(card2, playerx, target2) {
            return player != target2 && target2.isMin() && (target2.hp != 2 || target2.maxHp != 2);
          }).ai = function(target2) {
            if (target2.hp == 2 && target2.maxHp > 2) {
              return get.attitude(event.chooser, target2) * (2 - target2.maxHp) / 100;
            }
            return get.attitude(event.chooser, target2) * (2 - target2.hp);
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            result.targets[0].hp = 2;
            result.targets[0].maxHp = 2;
            result.targets[0].update();
          }
        }
      },
      paladin_baowei: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side && game.players[i] != player2 && game.players[i].isMin()) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u4FDD\u536B\uFF1A\u4EE4\u4E00\u540D\u53CB\u65B9\u968F\u4ECE\u83B7\u5F971\u70B9\u62A4\u7532", function(card2, playerx, target2) {
            return player != target2 && player.side == target2.side && target2.isMin();
          }).ai = function(target2) {
            return get.attitude(event.chooser, target2);
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            result.targets[0].changeHujia();
          }
        }
      },
      paladin_miying: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          var target2 = player.getEnemy();
          var added = [];
          for (var i = 0; i < ui.cardPile.childNodes.length; i++) {
            if (get.type(ui.cardPile.childNodes[i]) == "delay") {
              var name = ui.cardPile.childNodes[i].name;
              if (!added.includes(name) && !target2.hasJudge(name)) {
                target2.addJudge(ui.cardPile.childNodes[i]);
                added.add(name);
              }
            }
          }
          for (var i = 0; i < ui.discardPile.childNodes.length; i++) {
            if (get.type(ui.discardPile.childNodes[i]) == "delay") {
              var name = ui.discardPile.childNodes[i].name;
              if (!added.includes(name) && !target2.hasJudge(name)) {
                target2.addJudge(ui.discardPile.childNodes[i]);
                added.add(name);
              }
            }
          }
          if (added.length) {
            player.line(target2, "green");
          }
        }
      },
      mage_yufa: {
        trigger: { global: "useSkillAfter" },
        forced: true,
        filter(event2, player2) {
          return event2.career && event2.player.side == player2.side;
        },
        content() {
          trigger.player.actused--;
          trigger.player.updateActCount();
        }
      },
      mage_pingxu: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          "step 0";
          var list = [];
          for (var i in lib.card) {
            if (lib.card[i].stonehidden) {
              continue;
            }
            if (lib.card[i].type == "stonecard") {
              list.push(i);
            }
          }
          list = list.randomGets(3);
          var cards = [];
          for (var i = 0; i < list.length; i++) {
            cards.push(game.createCard(list[i]));
          }
          player.getLeader().chooseCardButton(cards, "\u9009\u62E9\u4E00\u5F20\u6CD5\u672F\u52A0\u5165\u624B\u724C", true);
          "step 1";
          player.getLeader().gain(result.links, "draw");
        }
      },
      mage_gushou: {
        trigger: { global: "damageBegin" },
        forced: true,
        filter(event2, player2) {
          if (event2.num <= 1) {
            return false;
          }
          return event2.player == player2.getLeader();
        },
        priority: -11,
        content() {
          trigger.num = 1;
        }
      },
      mage_jili: {
        trigger: { global: "useSkillAfter" },
        forced: true,
        filter(event2, player2) {
          return event2.career && event2.player.side == player2.side;
        },
        content() {
          player.draw();
        }
      },
      mage_aoshu: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().gain(game.createCard("spell_aoshuzhihui"), "gain2");
        }
      },
      mage_yanshu: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return player2.getLeader().countCards("e") > 0 && player2.getEnemy().hasFellow();
        },
        content() {
          "step 0";
          var num = player.getLeader().countCards("e");
          var map = [];
          var targets2 = player.getEnemy().getFellow();
          event.targets = targets2;
          for (var i = 0; i < targets2.length; i++) {
            map.push(0);
          }
          for (var i = 0; i < num; i++) {
            map[Math.floor(Math.random() * map.length)]++;
          }
          event.num = 0;
          event.map = map;
          "step 1";
          var targets2 = event.targets;
          if (event.num < targets2.length) {
            if (event.map[event.num]) {
              player.line(targets2[event.num], "fire");
              targets2[event.num].damage(event.map[event.num], "fire");
            }
            event.num++;
            event.redo();
          }
        }
      },
      druid_juhuo: {
        trigger: { global: "dieAfter" },
        filter(event2, player2) {
          return event2.player.isMin() && _status.currentPhase == player2.getLeader();
        },
        unique: true,
        content() {
          var target2 = player.getLeader();
          target2.actused--;
          target2.updateActCount();
          player.line(target2, "green");
        }
      },
      druid_yeyou: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          game.asyncDraw([player.getLeader(), player.getEnemy()], 1, { drawDeck: 1 });
        }
      },
      druid_chicheng: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          var target2 = player2.getLeader();
          return _status.currentPhase == target2 && target2.countFellow() > 1;
        },
        content() {
          var target2 = player.getLeader();
          var num = target2.countFellow();
          if (num > 1) {
            target2.actused -= num - 1;
            target2.updateActCount();
          }
        }
      },
      druid_qicheng: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().addSkill("druid_qicheng2");
        },
        ai: {
          threaten: 0.8
        }
      },
      druid_qicheng2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player.hasSkill("druid_qicheng");
        },
        content() {
          game.delay();
          var list = [];
          for (var i in lib.character) {
            if (lib.character[i].isFellowInStoneMode && !lib.character[i].isHiddenInStoneMode && lib.character[i].extraModeData && lib.character[i].extraModeData[0] == 1) {
              list.push(i);
            }
          }
          player.addFellowAuto(list.randomGet());
          player.removeSkill("druid_qicheng2");
        }
      },
      druid_renya: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          "step 0";
          player.getLeader().chooseControl("\u51B2\u950B", "\u6F5C\u884C").ai = function() {
            if (Math.random() < 0.5) {
              return "\u6F5C\u884C";
            }
            return "\u51B2\u950B";
          };
          "step 1";
          if (result.control == "\u6F5C\u884C") {
            player.maxHp++;
            player.hp++;
            player.update();
            player.tempHide();
          } else {
            player.draw();
            player.addSkill("stone_chongfeng");
            if (player.isTurnedOver()) {
              player.turnOver();
            }
          }
        }
      },
      druid_yuehuo: {
        trigger: { global: "damageBegin" },
        forced: true,
        unique: true,
        filter(event2) {
          return event2.card && get.type(event2.card) == "trick" && event2.notLink();
        },
        content() {
          trigger.num++;
        }
      },
      shaman_anhun: {
        trigger: { global: "dieAfter" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return event2.player.side == player2.side;
        },
        content() {
          player.line(player.getLeader(), "green");
          player.getLeader().drawDeck();
        }
      },
      shaman_zoushi: {
        trigger: { global: "useCardAfter" },
        direct: true,
        unique: true,
        filter(event2, player2) {
          return get.type(event2.card) == "stonecharacter" && event2.player == player2.getLeader();
        },
        content() {
          if (!player.storage.shaman_zoushi) {
            player.storage.shaman_zoushi = true;
          } else {
            var list = [];
            for (var i = 0; i < game.players.length; i++) {
              if (game.players[i].side != player.side) {
                list.push(game.players[i]);
              }
            }
            var target2 = list.randomGet();
            player.line(target2, "green");
            target2.damage();
            game.delay();
            player.logSkill("shaman_zoushi");
          }
        },
        ai: {
          threaten: 1.3
        }
      },
      shaman_zhuhuo: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          player.draw(Math.ceil(Math.random() * 3));
        }
      },
      shaman_peiyu: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          var fellows = player2.getLeader().getFellow();
          for (var i = 0; i < fellows.length; i++) {
            if (fellows[i].hasSkill("shaman_tuteng")) {
              return true;
            }
          }
          return false;
        },
        content() {
          var num = 0;
          var fellows = player.getLeader().getFellow();
          for (var i = 0; i < fellows.length; i++) {
            if (fellows[i].hasSkill("shaman_tuteng")) {
              num++;
            }
          }
          player.maxHp += num;
          player.hp += num;
          player.update();
        }
      },
      shaman_huoli: {
        trigger: { global: "phaseUseBegin" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return event2.player.career && player2.side == event2.player.side;
        },
        content() {
          player.line(trigger.player, "green");
          trigger.player.actused--;
          trigger.player.updateActCount();
        },
        ai: {
          threaten: 1.5
        }
      },
      warlock_fushishu: {
        trigger: { player: "phaseAfter" },
        forced: true,
        mark: true,
        intro: {
          content: "\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u540E\u6B7B\u4EA1"
        },
        content() {
          player.die();
        },
        ai: {
          threaten: 0.1
        }
      },
      paladin_zhengqianghaosheng: {
        trigger: { player: "phaseBegin" },
        forced: true,
        mark: true,
        intro: {
          content: "\u5728\u4F60\u7684\u4E0B\u4E00\u51C6\u5907\u9636\u6BB5\uFF0C\u4EE4\u6240\u6709\u53CB\u65B9\u968F\u4ECE\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E00\u5F20\u724C"
        },
        content() {
          player.removeSkill("paladin_zhengqianghaosheng");
          var list = player.getFellow();
          for (var i = 0; i < list.length; i++) {
            list[i].maxHp++;
            list[i].hp++;
            list[i].update();
          }
          game.asyncDraw(list);
        }
      },
      paladin_zhihuizhufu: {
        trigger: { player: "phaseBegin" },
        forced: true,
        mark: true,
        intro: {
          content(storage) {
            return "\u51C6\u5907\u9636\u6BB5\uFF0C" + get.translation(storage) + "\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C";
          }
        },
        filter(event2, player2) {
          return game.players.includes(player2.storage.paladin_zhihuizhufu);
        },
        content() {
          player.storage.paladin_zhihuizhufu.drawDeck();
        }
      },
      priest_kuaisuzhiliao: {
        mark: true,
        intro: {
          content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-1"
        },
        marktext: "\u6CBB",
        mod: {
          maxHandcard(player2, num) {
            return num - 1;
          }
        }
      },
      priest_anyingxingtai: {
        intro: {
          content(storage, player2) {
            return "\u804C\u4E1A\u6280\u80FD\u6539\u4E3A\u9020\u6210" + get.cnNumber(player2.storage.anyingxingtai) + "\u70B9\u4F24\u5BB3";
          }
        }
      },
      hunter_tanxianmao: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        mark: true,
        marktext: "\u5E3D",
        intro: {
          content: "\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u5C06\u4E00\u5F20\u63A2\u9669\u5E3D\u7F6E\u5165\u4E3B\u5C06\u7684\u624B\u724C"
        },
        content() {
          player.getLeader().addSkill("hunter_tanxianmao2");
        }
      },
      hunter_tanxianmao2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player.hasSkill("hunter_tanxianmao");
        },
        content() {
          player.gain(game.createCard("spell_tanxianmao"), "gain2");
          player.removeSkill("hunter_tanxianmao2");
        }
      },
      rogue_zhumo: {
        trigger: { player: "discardAfter" },
        filter(event2, player2) {
          for (var i = 0; i < event2.cards.length; i++) {
            if (get.position(event2.cards[i]) == "d") {
              if (event2.cards[i].name == "spell_zhumo") {
                return true;
              }
            }
          }
          return false;
        },
        forced: true,
        popup: false,
        content() {
          "step 0";
          event.num = 0;
          for (var i = 0; i < trigger.cards.length; i++) {
            if (get.position(trigger.cards[i]) == "d") {
              if (trigger.cards[i].name == "spell_zhumo") {
                event.num++;
              }
            }
          }
          event.target = player.getEnemy();
          "step 1";
          if (event.num-- && event.target.canAddFellow()) {
            event.target.addFellowAuto("stone_zhumo");
            event.redo();
          }
        }
      },
      druid_conglinzhihun: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        mark: true,
        intro: {
          content: "\u4F60\u6B7B\u4EA1\u540E\uFF0C\u53EC\u5524\u4E00\u4E2A\u6811\u4EBA"
        },
        content() {
          player.getLeader().addSkill("druid_conglinzhihun2");
        },
        ai: {
          threaten: 0.8
        }
      },
      druid_conglinzhihun2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player.hasSkill("druid_conglinzhihun");
        },
        content() {
          game.delay();
          player.addFellowAuto("stone_shurenx");
          player.removeSkill("druid_conglinzhihun2");
        }
      },
      shaman_xianzuzhishi: {
        mark: true,
        intro: {
          content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-1"
        },
        marktext: "\u7956",
        mod: {
          maxHandcard(player2, num) {
            return num - 1;
          }
        }
      },
      shaman_xianzuzhihun: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        mark: true,
        intro: {
          content: "\u4F60\u6B7B\u4EA1\u540E\uFF0C\u53EC\u5524\u4E00\u4E2A\u81EA\u8EAB\u7684\u590D\u5236"
        },
        marktext: "\u9B42",
        content() {
          var target2 = player.getLeader();
          target2.addSkill("shaman_xianzuzhihun2");
          target2.storage.shaman_xianzuzhihun = player.name;
        },
        ai: {
          threaten: 0.5
        }
      },
      shaman_xianzuzhihun2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          if (!player2.storage.shaman_xianzuzhihun) {
            return false;
          }
          return event2.player.hasSkill("shaman_xianzuzhihun");
        },
        content() {
          game.delay();
          player.addFellowAuto(player.storage.shaman_xianzuzhihun);
          player.removeSkill("shaman_xianzuzhihun2");
          delete player.storage.shaman_xianzuzhihun;
        }
      },
      shaman_fengnu: {
        unique: true,
        trigger: { player: "phaseAfter" },
        forced: true,
        mark: true,
        intro: {
          content: "\u7ED3\u5408\u7ED3\u675F\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408"
        },
        filter(event2, player2) {
          return event2.parent.name != "shaman_fengnu";
        },
        content() {
          player.phase();
        },
        ai: {
          order: -10,
          result: {
            target: 2
          },
          threaten: 1.5
        }
      },
      shaman_shihuawuqi: {
        trigger: { player: "phaseBegin" },
        forced: true,
        content() {
          player.draw(3);
        },
        mark: true,
        intro: {
          content: "\u51C6\u5907\u9636\u6BB5\uFF0C\u6478\u4E09\u5F20\u724C"
        },
        group: "shaman_shihuawuqi2"
      },
      shaman_shihuawuqi2: {
        trigger: { global: "phaseBegin" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player == player2.getLeader();
        },
        content() {
          player.removeSkill("shaman_shihuawuqi");
        }
      },
      mage_hanbingpingzhang: {
        trigger: { player: ["damageBegin", "loseHpBegin"] },
        forced: true,
        unique: true,
        priority: -55,
        mark: true,
        filter(event2, player2) {
          return player2.hp - event2.num < 2;
        },
        content() {
          trigger.num = player.hp - 2;
        },
        intro: {
          content: "\u4F53\u529B\u503C\u4E0D\u80FD\u964D\u81F32\u4EE5\u5185"
        },
        marktext: "\u5C4F",
        ai: {
          effect: {
            target(card2, player2, target2) {
              if (get.tag(card2, "damage") || get.tag(card2, "loseHp")) {
                if (target2.hp <= 2) {
                  return 0;
                }
              }
            }
          }
        },
        group: "mage_hanbingpingzhang2"
      },
      mage_hanbingpingzhang2: {
        trigger: { global: "phaseBegin" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player == player2.getLeader();
        },
        content() {
          player.removeSkill("mage_hanbingpingzhang");
        }
      },
      spell_modaoyou: {
        intro: {
          content(storage) {
            return "\u4E0B\u6B21\u5251\u5203\u4E71\u821E\u7684\u4F24\u5BB3+" + storage;
          }
        }
      },
      hunter_jiewang2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player.hasSkill("hunter_jiewang");
        },
        content() {
          player.gain(game.createCard(lib.beastList.randomGet() + "_stonecharacter"), "draw");
          player.removeSkill("hunter_jiewang2");
        }
      },
      hunter_zidanshangtang: {
        trigger: { player: "useCard" },
        forced: true,
        mark: true,
        intro: {
          content: "\u6BCF\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u6CD5\u672F\u724C\uFF0C\u4FBF\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u730E\u4EBA\u804C\u4E1A\u6CD5\u672F\u724C"
        },
        filter(event2) {
          return get.type(event2.card) == "stonecard";
        },
        content() {
          var list = ["spell_lierenyinji", "spell_guanmenfanggou", "spell_duochongsheji", "spell_kuaisusheji", "spell_zhaohuanchongwu"];
          player.gain(game.createCard(list.randomGet()), "draw");
        }
      },
      spell_yemanpaoxiao: {
        mark: true,
        intro: {
          content: "\u53CB\u65B9\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3+1"
        },
        global: "spell_yemanpaoxiao2"
      },
      spell_yemanpaoxiao2: {
        trigger: { source: "damageBegin" },
        forced: true,
        filter(event2, player2) {
          return player2.getLeader().hasSkill("spell_yemanpaoxiao") && event2.notLink();
        },
        content() {
          trigger.num++;
        }
      },
      stone_zibao: {
        trigger: { player: "phaseAfter" },
        forced: true,
        content() {
          player.die();
        }
      },
      spell_sijidaifa: {
        trigger: { player: "useCard" },
        forced: true,
        filter(event2, player2) {
          return get.type(event2.card) == "stonecard";
        },
        mark: true,
        intro: {
          content: "\u4F7F\u7528\u4E0B\u4E00\u5F20\u6CD5\u672F\u724C\u65F6\u83B7\u5F97X\u70B9\u884C\u52A8\u503C\uFF0CX\u4E3A\u8BE5\u6CD5\u672F\u7684\u884C\u52A8\u503C\u6D88\u8017\u4E14\u4E0D\u8D85\u8FC73"
        },
        content() {
          var num = lib.card[trigger.card.name].stoneact;
          if (num > 3) {
            num = 3;
          }
          player.actused -= num;
          player.updateActCount();
          player.removeSkill("spell_sijidaifa");
        }
      },
      shaman_qingwa: {
        trigger: { player: "phaseDrawBefore" },
        forced: true,
        unique: true,
        popup: false,
        content() {
          trigger.cancel();
        },
        ai: {
          threaten: 0.1
        }
      },
      stone_jingxiang: {
        trigger: { player: "phaseDrawBefore" },
        forced: true,
        unique: true,
        popup: false,
        content() {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card2) {
              if (card2.name == "bingliang") {
                return [0, 0];
              }
            }
          },
          noPhaseDelay: 1
        }
      },
      mage_mianyang: {
        mod: {
          cardEnabled(card2) {
            if (card2.name == "sha") {
              return false;
            }
          }
        },
        ai: {
          threaten: 0.1
        }
      },
      priest_xundao: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return player2.getLeader().countCards("h", { type: "stonecharacter" }) > 0;
        },
        content() {
          player.draw();
          player.addSkill("lschaofeng");
        }
      },
      priest_guangyao: {
        trigger: { player: "changeHp" },
        forced: true,
        unique: true,
        filter(event2) {
          return event2.changedHp != 0;
        },
        content() {
          player.draw(Math.abs(trigger.num));
        }
      },
      priest_zhufu: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side == player2.side && game.players[i] != player2) {
              return true;
            }
          }
          return false;
        },
        content() {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side == player.side && game.players[i] != player) {
              list.push(game.players[i]);
            }
          }
          var target2 = list.randomGet();
          player.line(target2, "green");
          target2.maxHp++;
          target2.hp++;
          target2.update();
        }
      },
      priest_hunwu: {
        unique: true
      },
      priest_faxian: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          "step 0";
          var list = [];
          for (var i in lib.card) {
            if (lib.card[i].stonehidden) {
              continue;
            }
            if (lib.card[i].type == "stonecharacter") {
              list.push(i);
            }
          }
          list = list.randomGets(3);
          var cards = [];
          for (var i = 0; i < list.length; i++) {
            cards.push(game.createCard(list[i]));
          }
          player.getLeader().chooseCardButton(cards, "\u9009\u62E9\u4E00\u4E2A\u968F\u4ECE\u52A0\u5165\u624B\u724C", true);
          "step 1";
          player.getLeader().gain(result.links, "draw");
        }
      },
      priest_shengliao: {
        trigger: { global: "recoverEnd" },
        forced: true,
        unique: true,
        filter(event2) {
          return event2.player.isMin();
        },
        content() {
          player.getLeader().drawDeck();
        }
      },
      priest_shengguang: {
        trigger: { global: "recoverEnd" },
        forced: true,
        unique: true,
        filter(event2) {
          return event2.player.isMin();
        },
        content() {
          player.draw();
        }
      },
      rogue_cisha: {
        trigger: { source: "damageEnd" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return event2.player.isAlive() && event2.player.isMin();
        },
        content() {
          trigger.player.die({ source: player });
        }
      },
      rogue_touxi: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          var target2 = player2.getLeader();
          return target2.countCards("e") > 0;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseCardTarget({
            position: "e",
            filterTarget(card2, player2, target2) {
              return player2.side != target2.side;
            },
            filterCard: true,
            ai1(card2) {
              return 9 - get.value(card2);
            },
            ai2(target2) {
              return get.damageEffect(target2, player, player);
            },
            prompt: "\u5077\u88AD\uFF1A\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u533A\u5185\u7684\u724C\u5E76\u5BF9\u4E00\u540D\u654C\u65B9\u89D2\u82721\u70B9\u4F24\u5BB3"
          });
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.discard(result.cards);
            event.chooser.line(result.targets[0]);
            result.targets[0].damage(event.chooser);
          }
        }
      },
      rogue_qiancang: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side != player2.side && game.players[i].hp == game.players[i].maxHp) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side != player.side && game.players[i].hp == game.players[i].maxHp) {
              list.push(game.players[i]);
            }
          }
          list.sort(lib.sort.seat);
          event.list = list;
          "step 1";
          if (event.list.length) {
            var current = event.list.shift();
            current.damage();
            player.line(current, "green");
            event.redo();
          }
        }
      },
      rogue_xunbao: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().addSkill("rogue_xunbao2");
        }
      },
      rogue_xunbao2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player.hasSkill("rogue_xunbao");
        },
        content() {
          player.gain(game.createCard("spell_sijidaifa"), "gain2");
          player.removeSkill("rogue_xunbao2");
        }
      },
      rogue_touqie: {
        trigger: { source: "damageEnd" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().drawDeck();
        }
      },
      rogue_zhaomu: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return player2.getLeader().canAddFellow();
        },
        content() {
          "step 0";
          player.getLeader().addFellowAuto("stone_haidao");
          "step 1";
          player.line(result, "green");
        }
      },
      warrior_zhujia: {
        trigger: { player: "damageEnd" },
        forced: true,
        unique: true,
        content() {
          var leader = player.getLeader();
          leader.changeHujia();
        }
      },
      warrior_tidun: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          var leader = player.getLeader();
          leader.changeHujia(2);
        }
      },
      warrior_tongling: {
        trigger: { global: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return event2.source.side == player2.side && event2.source != player2 && event2.source.countCards("h") <= 2;
        },
        content() {
          trigger.source.classList.remove("turnedover");
          player.line(trigger.source, "green");
        },
        ai: {
          threaten: 1.3
        }
      },
      warrior_baoluan: {
        trigger: { global: "damageEnd" },
        forced: true,
        filter(event2, player2) {
          return event2.player.isMin();
        },
        content() {
          player.draw();
        },
        ai: {
          threaten: 1.6
        }
      },
      warrior_jiangong: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != player2 && game.players[i].isMin()) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u76D1\u5DE5\uFF1A\u5BF9\u4E00\u540D\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\u7136\u540E\u4EE4\u5176\u6478\u4E24\u5F20\u724C", function(card2, playerx, target2) {
            return player != target2 && target2.isMin();
          }).ai = function(target2) {
            var att = get.attitude(event.chooser, target2);
            if (target2.hp == 1) {
              return -att;
            }
            if (target2.hp == 2) {
              return 0;
            }
            return att;
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            game.delay();
            result.targets[0].damage(event.chooser);
            result.targets[0].draw(2);
          }
        }
      },
      warlock_yuhuo: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player2) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player) {
              list.push(game.players[i]);
            }
          }
          list.sort(lib.sort.seat);
          event.list = list;
          "step 1";
          if (event.list.length) {
            var current = event.list.shift();
            current.damage();
            player.line(current, "green");
            event.redo();
          }
        }
      },
      warlock_zaihuo: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          var target2 = player.getLeader();
          var hs = target2.getCards("h");
          if (hs.length) {
            target2.discard(hs.randomGets(2));
          }
        }
      },
      warlock_yongsheng: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().addSkill("warlock_yongsheng2");
        },
        ai: {
          threaten: 0.1
        }
      },
      warlock_yongsheng2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player.hasSkill("warlock_yongsheng");
        },
        content() {
          game.delay();
          player.addFellowAuto("stone_kongjuzhanma");
          player.removeSkill("warlock_yongsheng2");
        }
      },
      warlock_zhaogui: {
        trigger: { player: "damageEnd" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return player2.getLeader().canAddFellow();
        },
        content() {
          player.getLeader().addFellowAuto("stone_xiaogui");
        }
      },
      warlock_nonghuo: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          var target2 = player.getLeader();
          target2.damage("fire");
          player.line(target2, "green");
          game.delay();
        }
      },
      paladin_zhaohuan: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().addSkill("paladin_zhaohuan2");
        }
      },
      paladin_zhaohuan2: {
        trigger: { player: "useCard" },
        forced: true,
        mark: true,
        intro: {
          content: "\u4F7F\u7528\u4E0B\u4E00\u5F20\u968F\u4ECE\u724C\u65F6\uFF0C\u83B7\u5F97\u4E24\u70B9\u884C\u52A8\u503C"
        },
        filter(event2, player2) {
          return get.type(event2.card) == "stonecharacter";
        },
        content() {
          player.actused -= 2;
          player.updateActCount();
          player.removeSkill("paladin_zhaohuan2");
        }
      },
      paladin_shouwei: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          var leader = player2.getLeader();
          return leader.hp < leader.maxHp;
        },
        content() {
          var leader = player.getLeader();
          leader.recover(2);
        }
      },
      paladin_chidun: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != player2.side && game.players[i].isMin() && game.players[i].countCards("he")) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u6301\u76FE\uFF1A\u5F03\u7F6E\u5BF9\u65B9\u4E00\u540D\u968F\u4ECE\u7684\u6240\u6709\u724C", function(card2, playerx, target2) {
            return player.side != target2.side && target2.isMin() && target2.countCards("he") > 0;
          }).ai = function(target2) {
            return target2.countCards("he");
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            game.delay();
            result.targets[0].discard(result.targets[0].getCards("he"));
          }
        }
      },
      paladin_zhaochao: {
        trigger: { global: "useSkillAfter" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return event2.career && event2.player.side == player2.side;
        },
        content() {
          player.draw(2);
        }
      },
      paladin_buji: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].name == "stone_xinbing" && game.players[i].side == player2.side) {
              return true;
            }
          }
          return false;
        },
        content() {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].name == "stone_xinbing" && game.players[i].side == player.side) {
              list.push(game.players[i]);
            }
          }
          for (var i = 0; i < list.length; i++) {
            list[i].maxHp++;
            list[i].hp++;
            list[i].update();
          }
          game.asyncDraw(list, 2);
          player.line(list, "green");
        }
      },
      paladin_hudun: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          player.changeHujia();
        }
      },
      mage_shifa: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side && game.players[i] != player2) {
              return true;
            }
          }
          return false;
        },
        content() {
          var target1 = player.getLeader();
          var target2 = player.getEnemy();
          var list = [];
          for (var i in lib.card) {
            if (lib.card[i].stonehidden) {
              continue;
            }
            if (lib.card[i].type == "stonecard") {
              list.push(i);
            }
          }
          target1.gain(game.createCard(list.randomGet()));
          target2.gain(game.createCard(list.randomGet()));
          target1.$draw();
          target2.$draw();
          game.delay();
        }
      },
      mage_minghuo: {
        trigger: { global: "damageBegin" },
        forced: true,
        filter(event2, player2) {
          return event2.source && event2.source == player2.getLeader() && event2.parent.name == "_mage_skill";
        },
        content() {
          trigger.num++;
        }
      },
      mage_tunfa: {
        trigger: { global: "useCard" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return get.type(event2.card) == "stonecard" && event2.player == player2.getLeader();
        },
        content() {
          player.draw();
        }
      },
      mage_lieyan: {
        trigger: { global: "useCardAfter" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return get.type(event2.card) == "stonecard" && event2.player == player2.getLeader();
        },
        content() {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != player.side) {
              list.push(game.players[i]);
            }
          }
          var target2 = list.randomGet();
          player.line(target2, "fire");
          target2.damage("fire");
          game.delay();
        },
        ai: {
          threaten: 1.3
        }
      },
      mage_zhufa: {
        trigger: { global: "useCard" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return get.type(event2.card) == "stonecard" && event2.player == player2.getLeader();
        },
        content() {
          trigger.player.actused--;
          trigger.player.updateActCount();
        }
      },
      mage_bingdong: {
        trigger: { source: "damageEnd" },
        forced: true,
        filter(event2, player2) {
          return event2.player.isMin() && event2.player != player2 && !event2.player.isTurnedOver();
        },
        content() {
          trigger.player.turnOver();
        }
      },
      hunter_xunshou: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side && game.players[i] != player2 && game.players[i].isMin()) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u9A6F\u517D\uFF1A\u9009\u62E9\u4E00\u540D\u5DF1\u65B9\u968F\u4ECE\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E24\u5F20\u724C", function(card2, playerx, target2) {
            return player != target2 && player.side == target2.side && target2.isMin();
          }).ai = function(target2) {
            return get.attitude(event.chooser, target2);
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            result.targets[0].maxHp++;
            result.targets[0].hp++;
            result.targets[0].update();
            result.targets[0].draw(2);
            result.targets[0].addSkill("lschaofeng");
          }
        }
      },
      hunter_jiewang: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().addSkill("hunter_jiewang2");
        }
      },
      hunter_qunxi: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          var targets2 = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player && game.players[i].side == player.side) {
              targets2.push(game.players[i]);
            }
          }
          targets2.sort(lib.sort.seat);
          game.asyncDraw(targets2);
        }
      },
      stone_zhiyu: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player && game.players[i].side == player.side && game.players[i].hp < game.players[i].maxHp) {
              game.players[i].recover();
            }
          }
        }
      },
      hunter_nuhou: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        content() {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != player.side) {
              game.players[i].addSkill("hunter_nuhou2");
            }
          }
        }
      },
      hunter_nuhou2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        unique: true,
        filter(event2, player2) {
          return player2.hasSkill("hunter_nuhou2");
        },
        content() {
          player.damage("nosource");
          player.removeSkill("hunter_nuhou2");
        }
      },
      stone_chongfeng: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          player.classList.remove("turnedover");
        }
      },
      druid_nuhuo: {
        trigger: { global: "useSkillAfter" },
        forced: true,
        filter(event2, player2) {
          return event2.career && event2.player.side == player2.side;
        },
        content() {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != player.side) {
              list.push(game.players[i]);
            }
          }
          var target2 = list.randomGet();
          player.line(target2, "green");
          target2.damage();
          game.delay();
        },
        ai: {
          threaten: 1.5
        }
      },
      druid_huwei: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != player2.side && game.players[i].isMin()) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u62A4\u536B\uFF1A\u5BF9\u4E00\u540D\u5BF9\u65B9\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\u6216\u5F03\u7F6E\u5176\u6240\u6709\u724C\u5E76\u5C06\u5176\u4F53\u529B\u4E0A\u9650\u6539\u4E3A1", function(card2, playerx, target2) {
            return player.side != target2.side && target2.isMin();
          }).ai = function(target2) {
            return Math.max(1, 10 - target2.hp);
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.target = result.targets[0];
            event.chooser.chooseControl("\u9020\u6210\u4F24\u5BB3", "discard_card").ai = function() {
              if (event.target.hp > 1) {
                return "discard_card";
              }
              return "\u9020\u6210\u4F24\u5BB3";
            };
            event.chooser.line(event.target);
            game.delay();
          } else {
            event.finish();
          }
          "step 2";
          if (result.control == "\u9020\u6210\u4F24\u5BB3") {
            event.target.damage(event.chooser);
          } else {
            event.target.discard(event.target.getCards("h"));
            if (event.target.maxHp > 2) {
              event.target.loseMaxHp(event.target.maxHp - 2);
            }
          }
        }
      },
      druid_yexingchengzhang: {
        trigger: { player: "phaseUseBegin" },
        forced: true,
        mark: true,
        intro: {
          content: "\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u83B7\u5F97\u4E09\u70B9\u989D\u5916\u884C\u52A8\u503C"
        },
        content() {
          player.actused -= 3;
          player.updateActCount();
          player.removeSkill("druid_yexingchengzhang");
        }
      },
      druid_ziyang: {
        trigger: { player: "phaseUseBegin" },
        forced: true,
        mark: true,
        intro: {
          content: "\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u83B7\u5F97\u56DB\u70B9\u989D\u5916\u884C\u52A8\u503C"
        },
        content() {
          player.actused -= 4;
          player.updateActCount();
          player.removeSkill("druid_ziyang");
        }
      },
      druid_chengzhang: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          var target2 = player.getLeader();
          target2.actused--;
          target2.updateActCount();
        },
        group: "druid_chengzhang2"
      },
      druid_chengzhang2: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().addSkill("druid_chengzhang3");
        }
      },
      druid_chengzhang3: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return event2.player.hasSkill("druid_chengzhang");
        },
        content() {
          if (player.countCards("h")) {
            game.delay();
            player.chooseToDiscard("h", true);
          }
          player.removeSkill("druid_chengzhang3");
        }
      },
      shaman_xueju: {
        trigger: { global: "useCard" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return get.type(event2.card) == "stonecharacter" && event2.player == player2.getLeader();
        },
        content() {
          player.draw();
        }
      },
      shaman_huoxi: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != player2.side && game.players[i].isMin()) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u706B\u88AD\uFF1A\u5BF9\u4E00\u540D\u5BF9\u65B9\u968F\u4ECE\u9020\u62102\u70B9\u4F24\u5BB3", function(card2, playerx, target2) {
            return player.side != target2.side && target2.isMin();
          }).ai = function(target2) {
            return Math.max(1, 10 - target2.hp);
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            game.delay();
            result.targets[0].damage(2, "fire", event.chooser);
          }
        }
      },
      shaman_fachao: {
        trigger: { global: "phaseEnd" },
        forced: true,
        filter(event2, player2) {
          return event2.player.career && player2.side == event2.player.side && event2.player.isAlive();
        },
        content() {
          trigger.player.drawDeck();
          trigger.player.recover();
        }
      },
      shaman_jili: {
        trigger: { global: "phaseEnd" },
        forced: true,
        filter(event2, player2) {
          if (event2.player.career && player2.side == event2.player.side) {
            for (var i = 0; i < game.players.length; i++) {
              if (!game.players[i].career && game.players[i].hasSkill("shaman_tuteng") && game.players[i].side == player2.side) {
                return true;
              }
            }
          }
          return false;
        },
        content() {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (!game.players[i].career && game.players[i].hasSkill("shaman_tuteng") && game.players[i].side == player.side) {
              list.push(game.players[i]);
            }
          }
          if (list.length) {
            game.asyncDraw(list);
          }
        }
      },
      shaman_huoshe: {
        trigger: { global: "damageBegin" },
        forced: true,
        filter(event2, player2) {
          return event2.source && event2.source != player2 && event2.source.isMin() && player2.side == event2.source.side && event2.notLink();
        },
        content() {
          trigger.num++;
        },
        ai: {
          threaten: 1.8
        }
      },
      _priest_skill: {
        enable: "phaseUse",
        filter(event2, player2) {
          if (player2.career != "priest") {
            return false;
          }
          if (player2.getActCount() + 2 > player2.actcount) {
            return false;
          }
          if (player2.storage.anyingxingtai) {
            return false;
          }
          return true;
        },
        usable: 1,
        prompt(event2) {
          if (event2.player.hasFellowSkill("priest_hunwu")) {
            return "\u4EE4\u76EE\u6807\u5931\u53BB1\u70B9\u4F53\u529B";
          }
          return "\u56DE\u590D1\u70B9\u4F53\u529B";
        },
        filterTarget(card2, player2, target2) {
          if (player2.hasFellowSkill("priest_hunwu")) {
            return true;
          }
          return target2.hp < target2.maxHp;
        },
        content() {
          player.actused += 2;
          player.updateActCount();
          event.parent.career = "priest";
          var num = 1;
          if (player.hasFellowSkill("stone_shenyou")) {
            num = 2;
          }
          if (player.hasFellowSkill("priest_hunwu")) {
            target.loseHp(num);
          } else {
            target.recover(num);
          }
        },
        ai: {
          order: 2,
          result: {
            target(player2, target2) {
              if (player2.hasFellowSkill("priest_hunwu")) {
                return -1;
              }
              return get.recoverEffect(target2, player2, target2);
            }
          }
        }
      },
      _priest_skillx: {
        enable: "phaseUse",
        filter(event2, player2) {
          if (player2.career != "priest") {
            return false;
          }
          if (player2.getActCount() + 2 > player2.actcount) {
            return false;
          }
          if (!player2.storage.anyingxingtai) {
            return false;
          }
          return true;
        },
        usable: 1,
        prompt(event2, player2) {
          return "\u9020\u6210" + get.cnNumber(_status.event.player.storage.anyingxingtai) + "\u70B9\u4F24\u5BB3";
        },
        filterTarget: true,
        content() {
          player.actused += 2;
          player.updateActCount();
          event.parent.career = "priest";
          var num = 1;
          target.damage(player.storage.anyingxingtai * num);
        },
        ai: {
          order: 2,
          result: {
            target(player2, target2) {
              return get.damageEffect(target2, player2, target2);
            }
          }
        }
      },
      _mage_skill: {
        enable: "phaseUse",
        filter(event2, player2) {
          if (player2.career != "mage") {
            return false;
          }
          if (player2.getActCount() + 2 > player2.actcount) {
            return false;
          }
          return true;
        },
        usable: 1,
        line: "fire",
        filterTarget(card2, player2, target2) {
          return !target2.career;
        },
        content() {
          player.actused += 2;
          player.updateActCount();
          target.damage("fire");
          event.parent.career = "mage";
        },
        ai: {
          order: 2,
          result: {
            target(player2, target2) {
              return get.damageEffect(target2, player2, target2, "fire");
            }
          }
        }
      },
      _warlock_skill: {
        enable: "phaseUse",
        filter(event2, player2) {
          if (player2.hasSkill("stone_lianyu")) {
            return false;
          }
          if (player2.career != "warlock") {
            return false;
          }
          if (player2.getActCount() + 2 > player2.actcount) {
            return false;
          }
          return true;
        },
        usable: 1,
        content() {
          player.actused += 2;
          player.updateActCount();
          player.drawDeck(2);
          event.parent.career = "warlock";
        },
        ai: {
          order: 0.5,
          result: {
            player: 1
          }
        }
      },
      _warlock_skillx: {
        enable: "phaseUse",
        filter(event2, player2) {
          if (!player2.hasSkill("stone_lianyu")) {
            return false;
          }
          if (player2.career != "warlock") {
            return false;
          }
          if (player2.getActCount() + 2 > player2.actcount) {
            return false;
          }
          if (!player2.canAddFellow()) {
            return false;
          }
          return true;
        },
        usable: 1,
        content() {
          "step 0";
          player.actused += 2;
          player.updateActCount();
          event.parent.career = "warlock";
          player.addFellowAuto("stone_diyuhuox");
          "step 1";
          var num = player.storage.stone_lianyu;
          if (num && get.itemtype(result) == "player") {
            result.maxHp += num;
            result.hp += num;
            result.directgain(get.cards(num));
          }
        },
        ai: {
          order: 0.5,
          result: {
            player: 1
          }
        }
      },
      _hunter_skill: {
        enable: "phaseUse",
        filter(event2, player2) {
          if (player2.career != "hunter") {
            return false;
          }
          if (player2.getActCount() + 2 > player2.actcount) {
            return false;
          }
          return true;
        },
        usable: 1,
        prompt(event2) {
          if (event2.player.hasFellowSkill("hunter_juji")) {
            return "\u9020\u62101\u70B9\u4F24\u5BB3";
          }
          return "\u5BF9\u654C\u65B9\u4E3B\u5C06\u9020\u62101\u70B9\u4F24\u5BB3";
        },
        selectTarget() {
          if (_status.event.player.hasFellowSkill("hunter_juji")) {
            return 1;
          }
          return -1;
        },
        filterTarget(card2, player2, target2) {
          if (player2.hasFellowSkill("hunter_juji")) {
            return target2 != player2;
          }
          return target2.career && target2.side != player2.side;
        },
        content() {
          player.actused += 2;
          player.updateActCount();
          target.damage();
          event.parent.career = "hunter";
        },
        ai: {
          order: 2,
          result: {
            target(player2, target2) {
              return get.damageEffect(target2, player2, target2);
            }
          }
        }
      },
      _warrior_skill: {
        enable: "phaseUse",
        filter(event2, player2) {
          if (player2.hujia >= 3) {
            return false;
          }
          if (player2.career != "warrior") {
            return false;
          }
          if (player2.getActCount() + 2 > player2.actcount) {
            return false;
          }
          return true;
        },
        usable: 1,
        content() {
          player.actused += 2;
          player.updateActCount();
          player.changeHujia(1);
          event.parent.career = "warrior";
        },
        ai: {
          order: 2,
          result: {
            player: 1
          }
        }
      },
      _rogue_skill: {
        enable: "phaseUse",
        filter(event2, player2) {
          if (player2.career != "rogue") {
            return false;
          }
          if (player2.getActCount() + 2 > player2.actcount) {
            return false;
          }
          return true;
        },
        usable: 1,
        content() {
          "step 0";
          player.actused += 2;
          player.updateActCount();
          var equip1 = get.cardPile(function(card2) {
            return get.subtype(card2) == "equip1";
          });
          if (!equip1) {
            equip1 = game.createCard("qingnang");
          }
          var equip4 = get.cardPile(function(card2) {
            return get.type(card2) == "equip" && get.subtype(card2) != "equip1";
          });
          if (!equip4) {
            equip4 = game.createCard("chitu");
          }
          player.$gain(equip1);
          setTimeout(function() {
            player.$gain(equip4);
          }, 250);
          game.delay();
          event.equip1 = equip1;
          event.equip4 = equip4;
          "step 1";
          player.equip(event.equip1);
          game.delay(0.5);
          "step 2";
          player.equip(event.equip4);
          event.parent.career = "rogue";
        },
        ai: {
          order(skill, player2) {
            if (!player2.getEquip(1) && player2.countCards("e") < 2) {
              if (player2.countCards("h", "sha") && player2.getActCount() + 3 <= player2.actcount) {
                return 4;
              }
              return 0.1;
            }
            return 0;
          },
          result: {
            player(player2) {
              if (player2.countCards("e") <= 2) {
                return 1;
              }
              return 0;
            }
          }
        }
      },
      _druid_skill: {
        enable: "phaseUse",
        filter(event2, player2) {
          if (player2.career != "druid") {
            return false;
          }
          if (player2.getActCount() + 2 > player2.actcount) {
            return false;
          }
          return lib.filter.cardEnabled({ name: "sha" }, player2);
        },
        usable: 1,
        filterTarget(card2, player2, target2) {
          return player2.canUse("sha", target2, null, false);
        },
        direct: true,
        content() {
          player.actused += 2;
          player.updateActCount();
          player.useCard({ name: "sha" }, targets, "_druid_skill", false).animate = false;
          event.parent.career = "druid";
        },
        ai: {
          order() {
            return get.order({ name: "sha" }) - 0.1;
          },
          result: {
            target(player2, target2) {
              return get.effect(target2, { name: "sha" }, player2, target2);
            }
          }
        }
      },
      shaman_tuteng: {
        trigger: { player: "phaseDrawBefore" },
        forced: true,
        popup: false,
        content() {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card2) {
              if (card2.name == "bingliang") {
                return [0, 0];
              }
            }
          },
          noPhaseDelay: 1
        }
      },
      shaman_zhiliao: {
        trigger: { player: "phaseEnd" },
        forced: true,
        direct: true,
        content() {
          "step 0";
          var players = get.players();
          var targets2 = [];
          for (var i = 0; i < players.length; i++) {
            if (players[i].side == player.side && !players[i].career && players[i].hp < players[i].maxHp) {
              targets2.push(players[i]);
              players[i].recover();
            }
          }
          if (targets2.length) {
            player.logSkill("shaman_zhiliao");
          } else {
            event.finish();
          }
          "step 1";
          game.delay();
        },
        ai: {
          threaten: 2
        }
      },
      shaman_fali_old: {
        trigger: { global: "phaseEnd" },
        forced: true,
        direct: true,
        filter(event2, player2) {
          return event2.player == player2.getLeader();
        },
        content() {
          "step 0";
          var players = get.players();
          var targets2 = [];
          for (var i = 0; i < players.length; i++) {
            if (players[i].side == player.side && !players[i].career && players[i].countCards("h") <= 1) {
              targets2.push(players[i]);
            }
          }
          if (targets2.length) {
            game.asyncDraw(targets2);
            player.logSkill("shaman_fali");
          } else {
            event.finish();
          }
          "step 1";
          game.delay();
        }
      },
      shaman_zhuore: {
        trigger: { global: "phaseEnd" },
        forced: true,
        direct: true,
        filter(event2, player2) {
          return event2.player == player2.getLeader();
        },
        content() {
          "step 0";
          var players = get.players();
          var targets2 = [];
          for (var i = 0; i < players.length; i++) {
            if (players[i].side != player.side && !players[i].career) {
              targets2.push(players[i]);
            }
          }
          if (targets2.length) {
            var target2 = targets2.randomGet();
            player.logSkill("shaman_zhuore", target2);
            target2.damage();
          } else {
            event.finish();
          }
          "step 1";
          game.delay();
        }
      },
      _shaman_skill: {
        enable: "phaseUse",
        filter(event2, player2) {
          if (player2.career != "shaman") {
            return false;
          }
          if (!player2.canAddFellow()) {
            return false;
          }
          if (player2.getActCount() + 2 > player2.actcount) {
            return false;
          }
          return true;
        },
        usable: 1,
        content() {
          player.actused += 2;
          player.updateActCount();
          var name = "stone_tuteng" + Math.ceil(Math.random() * 4);
          player.addFellowAuto(name);
          event.parent.career = "shaman";
        },
        ai: {
          order: 2,
          result: {
            player: 1
          }
        }
      },
      _paladin_skill: {
        enable: "phaseUse",
        filter(event2, player2) {
          if (player2.career != "paladin") {
            return false;
          }
          if (!player2.canAddFellow()) {
            return false;
          }
          if (player2.getActCount() + 2 > player2.actcount) {
            return false;
          }
          return true;
        },
        usable: 1,
        content() {
          player.actused += 2;
          player.updateActCount();
          player.addFellowAuto("stone_xinbing");
          event.parent.career = "paladin";
        },
        ai: {
          order: 2,
          result: {
            player: 1
          }
        }
      },
      lschaofeng: {
        mark: true,
        intro: {
          content: "\u5DF2\u83B7\u5F97\u5632\u8BBD"
        }
      },
      _lschaofeng: {
        mod: {
          targetEnabled(card2, player2, target2) {
            if (target2.hasSkill("lschaofeng")) {
              return;
            }
            if (card2.name == "sha") {
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].side == target2.side && game.players[i].hasSkill("lschaofeng")) {
                  return false;
                }
              }
            }
          }
        }
      },
      spell_anyingkuangluan_die: {
        trigger: { player: "phaseAfter" },
        forced: true,
        unique: true,
        content() {
          player.die();
        }
      },
      stone_juxingchanchu1: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != player2.side && game.players[i].isMin()) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u6BD2\u6DB2\uFF1A\u4EE4\u4E00\u540D\u654C\u65B9\u968F\u4ECE\u5931\u53BB1\u70B9\u4F53\u529B", function(card2, playerx, target2) {
            return player.side != target2.side && target2.isMin();
          }).ai = function(target2) {
            return Math.max(1, 10 - target2.hp);
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            game.delay();
            result.targets[0].addSkill("stone_juxingchanchu2");
          }
        }
      },
      stone_juxingchanchu2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        unique: true,
        filter(event2, player2) {
          return player2.hasSkill("stone_juxingchanchu2");
        },
        content() {
          player.loseHp();
          player.removeSkill("stone_juxingchanchu2");
        }
      },
      stone_shishigui1: {
        trigger: { player: "dieBegin" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != player2 && game.players[i].isMin()) {
              return true;
            }
          }
          return false;
        },
        content() {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player) {
              game.players[i].addSkill("stone_shishigui2");
            }
          }
        }
      },
      stone_shishigui2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        unique: true,
        filter(event2, player2) {
          return player2.hasSkill("stone_shishigui2");
        },
        content() {
          player.loseHp();
          player.removeSkill("stone_shishigui2");
        }
      },
      stone_fennuxiaoji1: {
        trigger: { player: "phaseBegin" },
        filter(event2, player2) {
          return player2.countCards("h") == 0;
        },
        content() {
          player.draw(2);
        }
      },
      stone_fatiaozhuru1: {
        trigger: { player: "phaseEnd" },
        filter(event2, player2) {
          return player2.countCards("h") == 0;
        },
        content() {
          player.draw(2);
        }
      },
      stone_qianxing: {
        trigger: { source: "fellow" },
        silent: true,
        unique: true,
        content() {
          player.tempHide();
        }
      },
      stone_kutongsiseng1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().addSkill("stone_kutongsiseng2");
        }
      },
      stone_kutongsiseng2: {
        trigger: { player: "phaseEnd" },
        forced: true,
        content() {
          player.draw();
          player.removeSkill("stone_kutongsiseng2");
        }
      },
      stone_yuanguanying1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u6697\u5F71\uFF1A\u9009\u62E9\u654C\u65B9\u4E00\u540D\u89D2\u8272\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u6740", function(card2, player2, target2) {
            return lib.filter.targetEnabled({ name: "sha" }, event.chooser, target2);
          }).ai = function(target2) {
            return get.effect(target2, { name: "sha" }, event.chooser);
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.useCard({ name: "sha" }, result.targets, false);
          }
        }
      },
      stone_zhucangzhe1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side == player2.side && game.players[i] != player2) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u53D1\u660E\uFF1A\u9009\u62E9\u5DF1\u65B9\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C", function(card2, playerx, target2) {
            return player != target2 && player.side == target2.side;
          }).ai = function(target2) {
            return get.attitude(event.chooser, target2);
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            result.targets[0].draw();
          }
        }
      },
      stone_zhongshi1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != player2.side && game.players[i].isMin() && game.players[i].countCards("he")) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u53EB\u56A3\uFF1A\u5F03\u7F6E\u5BF9\u65B9\u4E00\u540D\u968F\u4ECE\u7684\u6240\u6709\u724C", function(card2, playerx, target2) {
            return player.side != target2.side && target2.isMin() && target2.countCards("he") > 0;
          }).ai = function(target2) {
            return target2.countCards("he");
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            game.delay();
            result.targets[0].discard(result.targets[0].getCards("he"));
          }
        }
      },
      stone_huoqiangshou1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].side != player2.side && game.players[i].isMin()) {
              return true;
            }
          }
          return false;
        },
        content() {
          "step 0";
          event.chooser = player.getLeader();
          event.chooser.chooseTarget("\u706B\u67AA\uFF1A\u5BF9\u4E00\u540D\u5BF9\u65B9\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3", function(card2, playerx, target2) {
            return player.side != target2.side && target2.isMin();
          }).ai = function(target2) {
            return Math.max(1, 10 - target2.hp);
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            game.delay();
            result.targets[0].damage(event.chooser);
          }
        }
      },
      stone_dijieshicong1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return player2.getEnemy().countCards("e") > 0;
        },
        content() {
          var enemy = player.getEnemy();
          var es = enemy.getCards("e");
          if (es.length) {
            player.getLeader().line(enemy);
            game.delay();
            enemy.discard(es.randomGet());
          }
        }
      },
      stone_yaosaishouwei1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().addTempSkill("stone_yaosaishouwei2");
        }
      },
      stone_yaosaishouwei2: {
        mod: {
          maxHandcard(player2, num) {
            return num + 2;
          }
        }
      },
      stone_famingjia1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          player.getLeader().draw(2);
        }
      },
      stone_chilundashi1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          player.addSkill("stone_chilundashi2");
        }
      },
      stone_chilundashi2: {
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        content() {
          trigger.num++;
          player.removeSkill("stone_chilundashi2");
        }
      },
      stone_hanguangzhizhe1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          var targets2 = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player) {
              targets2.push(game.players[i]);
            }
          }
          targets2.sort(lib.sort.seat);
          game.asyncDraw(targets2);
        }
      },
      stone_aihaozhihun1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        content() {
          var targets2 = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side != player.side) {
              targets2.push(game.players[i]);
            }
          }
          targets2.sort(lib.sort.seat);
          for (var i = 0; i < targets2.length; i++) {
            targets2[i].discard(targets2[i].getCards("he"));
          }
        }
      },
      stone_yanjingshe1: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          var num = player2.getEnemy().countFellow();
          return num > 0 && num >= player2.getLeader().countFellow();
        },
        content() {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i].side != player.side) {
              list.push(game.players[i]);
            }
          }
          if (list.length) {
            var target2 = list.randomGet();
            player.line(target2, "green");
            target2.die({ source: player });
            game.delay();
          }
        }
      },
      stone_yanjingshe_old: {
        trigger: { source: "fellow" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          return player2.getEnemy().countFellow() >= player2.getLeader().countFellow();
        },
        content() {
          "step 0";
          event.chooser = player.getEnemy();
          event.chooser.chooseTarget(
            "\u6BD2\u566C\uFF1A\u9009\u62E9\u5DF1\u65B9\u4E00\u540D\u968F\u4ECE\u4EE4\u5176\u6B7B\u4EA1",
            function(card2, playerx, target2) {
              return target2.isMin() && target2.side != player.side;
            },
            true
          ).ai = function(target2) {
            return -target2.hp;
          };
          player.line(event.chooser);
          "step 1";
          if (result.bool) {
            event.chooser.line(result.targets[0]);
            game.delay();
            result.targets[0].die();
          }
        }
      },
      stone_mafengzhuru1: {
        trigger: { player: "dieBegin" },
        forced: true,
        filter(event2) {
          return event2.source && event2.source.isMin();
        },
        content() {
          trigger.source.addSkill("stone_mafengzhuru2");
        }
      },
      stone_mafengzhuru2: {
        trigger: { global: "dieAfter" },
        forced: true,
        popup: false,
        unique: true,
        filter(event2, player2) {
          return player2.hasSkill("stone_mafengzhuru2");
        },
        content() {
          player.loseHp();
          player.removeSkill("stone_mafengzhuru2");
        }
      },
      stone_zhufu: {
        trigger: { global: "phaseEnd" },
        forced: true,
        unique: true,
        filter(event2, player2) {
          if (event2.player != player2.getLeader()) {
            return false;
          }
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player2 && game.players[i].side == player2.side && game.players[i].hp < game.players[i].maxHp) {
              return true;
            }
          }
          return false;
        },
        content() {
          var list = [];
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i].isMin() && game.players[i] != player && game.players[i].side == player.side && game.players[i].hp < game.players[i].maxHp) {
              list.push(game.players[i]);
            }
          }
          if (list.length) {
            var target2 = list.randomGet();
            target2.recover();
            game.delay();
            player.line(target2, "green");
          }
        }
      },
      _actcount: {
        mod: {
          cardEnabled(card2, player2) {
            if (player2.isMin()) {
              return;
            }
            if (_status.currentPhase != player2) {
              return;
            }
            var stoneact = get.info(card2).stoneact;
            if (typeof stoneact != "number") {
              stoneact = 1;
            }
            if (player2.getActCount() + stoneact > player2.actcount) {
              return false;
            }
          }
        },
        trigger: { player: "phaseBegin" },
        forced: true,
        popup: false,
        priority: 15,
        filter(event2, player2) {
          return !player2.isMin();
        },
        content() {
          player.actused = 0;
          if (player.side) {
            player.actcount = player.getEnemy().actcount + 1;
          } else {
            player.actcount = player.getEnemy().actcount;
            if (!_status.actcoin) {
              _status.actcoin = true;
              player.actused--;
            }
          }
          if (player.actcount > 6) {
            if (get.config("mana_mode") == "inc") {
              player.actcount = 6;
            } else {
              player.actcount -= 4;
            }
          }
          player.updateActCount();
          player.getEnemy().updateActCount("outphase");
        }
      },
      _actcount2: {
        trigger: { player: "useCard" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return !player2.isMin() && !event2.noActCount && _status.currentPhase == player2;
        },
        content() {
          var stoneact = get.info(trigger.card).stoneact;
          if (typeof stoneact === "number") {
            player.actused += stoneact - 1;
          }
          player.updateActCount();
        }
      },
      stonesha: {
        unique: true,
        mod: {
          cardname(card2) {
            if (lib.card[card2.name].type == "equip") {
              return "sha";
            }
          }
        }
      },
      stoneshan: {
        unique: true,
        mod: {
          cardname(card2) {
            if (lib.card[card2.name].type.indexOf("stone") == 0) {
              return "shan";
            }
          }
        }
      },
      stonedraw: {
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        popup: false,
        content() {
          trigger.num--;
        },
        ai: {
          effect: {
            target(card2) {
              if (card2.name == "bingliang") {
                return 0.6;
              }
            }
          }
        }
      },
      _stonerage1: {
        trigger: { player: "damageEnd" },
        forced: true,
        popup: false,
        content() {
          if (player.isMin()) {
            player.changeRage(3 * trigger.num);
          } else {
            player.changeRage(6 * trigger.num);
          }
        }
      },
      _stonerage2: {
        trigger: { player: "dieBegin" },
        forced: true,
        popup: false,
        content() {
          if (player.isMin()) {
            player.changeRage(10);
          } else {
            player.changeRage(20);
          }
        }
      },
      _stonerage3: {
        trigger: { player: "phaseAfter" },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return !player2.isMin() && player2.getEnemy().countFellow() > player2.countFellow();
        },
        content() {
          player.changeRage((player.getEnemy().countFellow() - player.countFellow()) * 10);
        }
      },
      _stonerage_add: {
        trigger: { player: "phaseBegin" },
        direct: true,
        priority: 10,
        filter(event2, player2) {
          if (!player2.canAddFellow()) {
            return false;
          }
          if (player2 == game.me) {
            return _status.friendRage >= 100;
          } else if (player2 == game.me.getEnemy()) {
            return _status.enemyRage >= 100;
          }
          return false;
        },
        content() {
          "step 0";
          var list = [];
          var list2 = [];
          for (var i in lib.character) {
            if (lib.character[i].trashBin.includes("stonelegend_" + player.career)) {
              list.push(i);
            } else if (lib.character[i].trashBin.includes("stonelegend")) {
              list2.push(i);
            }
          }
          var dialog = ui.create.dialog("hidden", "\u53EC\u5524\u4E00\u540D\u4F20\u8BF4\u968F\u4ECE", '<div class="text center">\u6D88\u8017100\u6012\u6C14\u503C\u548C4\u70B9\u884C\u52A8\u503C</div>', [list.concat(list2), "character"]);
          var heilong = false;
          var dc = player.getEnemy().countFellow() - player.countFellow();
          if (dc > 2) {
            heilong = true;
          } else if (dc == 2) {
            if (player.getEnemy().countFellow() >= 3) {
              heilong = Math.random() < 0.5;
            } else if (player.actcount - player.getActCount() <= 0) {
              heilong = true;
            } else {
              dc = 0;
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].isMin() && game.players[i].side != player.side) {
                  dc += game.players[i].hp;
                }
              }
              if (dc > 5) {
                heilong = true;
              } else {
                heilong = Math.random() < 0.3;
              }
            }
          }
          var honglong = false;
          if (!heilong) {
            var num = 0;
            for (var i = 0; i < game.players.length; i++) {
              if (game.players[i] == player) {
                num += 1.5 * (game.players[i].maxHp - game.players[i].hp);
              } else if (game.players[i].side == player.side) {
                num += game.players[i].maxHp - game.players[i].hp;
              }
            }
            if (num > 6) {
              honglong = true;
            } else if (player.maxHp - player.hp >= 3 && player.hp <= 2) {
              honglong = true;
            }
          }
          player.chooseButton(dialog).ai = function(button) {
            if (button.link == "stone_siwangzhiyi") {
              if (heilong) {
                return 3;
              }
              return 0;
            }
            if (button.link == "stone_alaikesita") {
              if (honglong) {
                return 2;
              }
              return 0;
            }
            return Math.random();
          };
          "step 1";
          if (result.bool) {
            player.$skill(get.translation(result.links[0]), "legend", "metal");
            game.delay(2);
            event.addname = result.links[0];
            player.changeRage(-100);
            player.actused += 4;
            player.updateActCount();
          } else {
            event.finish();
          }
          "step 2";
          if (event.addname) {
            if (event.addname == "stone_jialakesi") {
              if (player.name == "stone_jialakesix") {
                player.hp = player.maxHp;
                player.update();
                player.actused -= 4;
                player.updateActCount();
                player.storage.stone_lianyu++;
              } else {
                if (player.name2) {
                  player.storage.stone_lianyu = 1;
                } else {
                  player.storage.stone_lianyu = 0;
                }
                player.init("stone_jialakesix");
                game.addVideo("reinit2", player, "stone_jialakesix");
              }
              player.syncStorage("stone_lianyu");
              var card2 = game.createCard("stone_jialakesi_stonecharacter");
              card2.node.info.remove();
              card2.node.addinfo.remove();
              player.$give(card2, player);
            } else {
              player.addFellowAuto(event.addname);
            }
          }
        }
      }
    },
    translate: {
      shaman: "\u8428\u6EE1",
      mage: "\u6CD5\u5E08",
      priest: "\u7267\u5E08",
      warrior: "\u6218\u58EB",
      warlock: "\u672F\u58EB",
      knight: "\u6B7B\u4EA1\u9A91\u58EB",
      rogue: "\u6F5C\u884C\u8005",
      paladin: "\u5723\u9A91\u58EB",
      hunter: "\u730E\u4EBA",
      druid: "\u5FB7\u9C81\u4F0A",
      stone_siwangzhiyi: "\u6B7B\u4EA1\u4E4B\u7FFC",
      stone_alaikesita: "\u963F\u83B1\u514B\u8428",
      stone_nuoziduomu: "\u8BFA\u5179\u591A\u59C6",
      stone_maligousi: "\u739B\u91CC\u82DF\u65AF",
      stone_aolajier: "\u5965\u62C9\u57FA\u5C14",
      stone_andongni: "\u5B89\u4E1C\u5C3C",
      stone_jialakesi: "\u52A0\u62C9\u514B\u65AF",
      stone_jialakesix: "\u52A0\u62C9\u514B\u65AF",
      stone_kelushi: "\u514B\u9C81\u4EC0",
      stone_geluomashi: "\u683C\u7F57\u739B\u4EC0",
      stone_aidewen: "\u827E\u5FB7\u6E29",
      stone_sainaliusi: "\u585E\u7EB3\u7559\u65AF",
      stone_fuding: "\u5F17\u4E01",
      stone_weilun: "\u7EF4\u7EB6",
      stone_fushi: "\u7F1A\u8A93",
      stone_fushi_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u4E3A\u6240\u6709\u53CB\u65B9\u89D2\u8272\u56DE\u590D\u6240\u6709\u4F53\u529B\u503C\u3002",
      stone_mieshi: "\u706D\u4E16",
      stone_mieshi_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5BF9\u6240\u6709\u5176\u4ED6\u968F\u4ECE\u9020\u62102\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u5F03\u7F6E\u5DF1\u65B9\u4E3B\u5C06\u7684\u6240\u6709\u624B\u724C\u3002",
      stone_shixu: "\u65F6\u5E8F",
      stone_shixu_info: "\u4F60\u51FA\u573A\u7684\u56DE\u5408\u5185\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u83B7\u5F974\u70B9\u884C\u52A8\u503C\u3002",
      stone_mowang: "\u9B54\u7F51",
      stone_mowang_info: "\u5DF1\u65B9\u6CD5\u672F\u5BF9\u4E3B\u5C06\u4F24\u5BB3+2\uFF0C\u5BF9\u968F\u4ECE\u4F24\u5BB3+4\u3002",
      stone_zhiyin: "\u6307\u5F15",
      stone_zhiyin_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u4F7F\u7528\u4E00\u5F20\u6CD5\u672F\u724C\uFF0C\u5C06\u4E00\u5F20\u706B\u7403\u672F\u7F6E\u4E8E\u5176\u624B\u724C\u3002",
      stone_bianshen: "\u53D8\u8EAB",
      stone_bianshen_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u82E5\u5DF1\u65B9\u4E3B\u5C06\u804C\u4E1A\u4E3A\u672F\u58EB\uFF0C\u5219\u4EE3\u4E4B\u6210\u4E3A\u65B0\u7684\u4E3B\u5C06\uFF1B\u82E5\u5DF1\u53D8\u8EAB\uFF0C\u5219\u6539\u4E3A\u4EE4\u4F60\u53EC\u5524\u7684\u5730\u72F1\u706B\u7684\u521D\u59CB\u624B\u724C\u6570\u548C\u4F53\u529B\u503C+1\u3002",
      stone_lianyu: "\u70BC\u72F1",
      stone_lianyu_info: "\u4F60\u7684\u804C\u4E1A\u6280\u80FD\u6539\u4E3A\u53EC\u5524\u4E00\u4E2A\u5730\u72F1\u706B\u3002",
      stone_lianji: "\u8FDE\u51FB",
      stone_lianji_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u53EC\u5524\u4E00\u4E2A\u968F\u4ECE\uFF0C\u4FBF\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E00\u5F20\u724C\u3002",
      stone_shenyu: "\u795E\u8C15",
      stone_shenyu_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u53EC\u5524\u4E24\u4E2A\u5632\u8BBD\u6811\u4EBA\uFF0C\u6216\u4EE4\u6240\u6709\u5176\u4ED6\u968F\u4ECE\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E24\u5F20\u724C\u3002",
      stone_fuchou: "\u590D\u4EC7",
      stone_fuchou_info: "\u4F60\u6B7B\u4EA1\u540E\uFF0C\u89C6\u4E3A\u5DF1\u65B9\u4E3B\u5C06\u4F7F\u7528\u4E86\u4E00\u5F20\u590D\u4EC7\u4E4B\u6012\u3002",
      stone_shenyou: "\u795E\u4F51",
      stone_shenyou_info: "\u5DF1\u65B9\u4E3B\u5C06\u7684\u804C\u4E1A\u6280\u80FD\u548C\u6CD5\u672F\u7684\u6CBB\u7597\u6548\u679C\u7FFB\u500D\u3002",
      stone_jinu: "\u6FC0\u6012",
      stone_jinu_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u5DF1\u53D7\u4F24\uFF0C\u5219\u989D\u5916\u6478\u4E24\u5F20\u724C\u3002",
      spell_shenshengxinxing: "\u795E\u5723\u65B0\u661F",
      spell_shenshengxinxing_info: "\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u4EE4\u6240\u6709\u53CB\u65B9\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      spell_shengguangzhadan: "\u5723\u5149\u70B8\u5F39",
      spell_shengguangzhadan_info: "\u5BF9\u6240\u6709\u968F\u4ECE\u9020\u6210\u7B49\u540C\u4E8E\u5176\u624B\u724C\u6570\u7684\u4F24\u5BB3\u3002",
      spell_maizang: "\u57CB\u846C",
      spell_maizang_info: "\u4EE4\u4E00\u540D\u654C\u65B9\u968F\u4ECE\u6B7B\u4EA1\uFF08\u4E0D\u89E6\u53D1\u6B7B\u4EA1\u6280\u80FD\uFF09\uFF0C\u5E76\u5C06\u4E00\u5F20\u4E0E\u8BE5\u968F\u4ECE\u540C\u540D\u7684\u968F\u4ECE\u6D17\u5165\u4F60\u7684\u724C\u5E93\u3002",
      spell_xinlingshijie: "\u5FC3\u7075\u89C6\u754C",
      spell_xinlingshijie_info: "\u5C06\u4E00\u5F20\u654C\u65B9\u4E3B\u5C06\u624B\u724C\u7684\u590D\u5236\u7F6E\u4E8E\u4F60\u7684\u624B\u724C\u3002",
      spell_naluzhiguang: "\u7EB3\u9C81\u4E4B\u5149",
      spell_naluzhiguang_info: "\u6062\u590D1\u70B9\u4F53\u529B\u503C\uFF0C\u82E5\u76EE\u6807\u4ECD\u5904\u4E8E\u53D7\u4F24\u72B6\u6001\uFF0C\u5219\u53EC\u5524\u4E00\u540D\u5723\u5149\u62A4\u536B\u3002",
      spell_zhiliaozhihuan: "\u6CBB\u7597\u4E4B\u73AF",
      spell_zhiliaozhihuan_info: "\u4EE4\u6240\u6709\u968F\u4ECE\u56DE\u590D3\u70B9\u4F53\u529B\u3002",
      spell_zhenyanshu: "\u771F\u8A00\u672F",
      spell_zhenyanshu_info: "\u4EE4\u4E00\u540D\u968F\u4ECE\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\uFF1B\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u3002",
      spell_enzeshu: "\u6069\u6CFD\u672F",
      spell_enzeshu_info: "\u4EE4\u4E00\u540D\u968F\u4ECE\u589E\u52A03\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u3002",
      spell_anyingxingtai: "\u6697\u5F71\u5F62\u6001",
      priest_anyingxingtai: "\u6697\u5F71\u5F62\u6001",
      spell_anyingxingtai_info: "\u4F60\u7684\u804C\u4E1A\u6280\u80FD\u6539\u4E3A\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u82E5\u5DF2\u8FDB\u5165\u6697\u5F71\u5F62\u6001\uFF0C\u5219\u6539\u4E3A\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
      spell_kuaisuzhiliao: "\u5FEB\u901F\u6CBB\u7597",
      spell_kuaisuzhiliao_info: "\u56DE\u590D2\u70B9\u4F53\u529B\u3002",
      spell_xinlinghanbao: "\u5FC3\u7075\u64BC\u7206",
      spell_xinlinghanbao_info: "\u5BF9\u654C\u65B9\u4E3B\u5C06\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
      spell_kongxinshu: "\u63A7\u5FC3\u672F",
      spell_kongxinshu_info: "\u590D\u5236\u654C\u65B9\u724C\u5E93\u4E2D\u7684\u4E00\u5F20\u968F\u4ECE\uFF0C\u5C06\u5176\u7F6E\u5165\u6218\u573A\u3002",
      stone_shengguanghuwei: "\u5723\u5149\u62A4\u536B",
      priest_shengguang: "\u5723\u5149",
      priest_shengguang_info: "\u6BCF\u5F53\u4E00\u540D\u968F\u4ECE\u83B7\u5F97\u6CBB\u7597\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
      spell_nuxi: "\u6012\u88AD",
      spell_nuxi_info: "\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u83B7\u5F972\u70B9\u62A4\u7532\u3002",
      spell_dunpaimengji: "\u76FE\u724C\u731B\u51FB",
      spell_dunpaimengji_info: "\u5BF9\u4E00\u540D\u968F\u4ECE\u9020\u6210\u7B49\u540C\u4E8E\u4F60\u62A4\u7532\u503C\u7684\u4F24\u5BB3\u3002",
      spell_zhansha: "\u65A9\u6740",
      spell_zhansha_info: "\u4EE4\u4E00\u540D\u5DF2\u53D7\u4F24\u7684\u654C\u65B9\u968F\u4ECE\u6B7B\u4EA1\u3002",
      spell_nuhuozhongshao: "\u6012\u706B\u4E2D\u70E7",
      spell_nuhuozhongshao_info: "\u5BF9\u4E00\u540D\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u4EE4\u5176\u6478\u4E24\u5F20\u724C\u3002",
      spell_xuanfengzhan: "\u65CB\u98CE\u65A9",
      spell_xuanfengzhan_info: "\u5BF9\u6240\u6709\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      spell_juemingluandou: "\u7EDD\u547D\u4E71\u6597",
      spell_juemingluandou_info: "\u968F\u673A\u4FDD\u7559\u4E00\u540D\u968F\u4ECE\uFF0C\u7136\u540E\u4EE4\u6240\u6709\u5176\u4ED6\u968F\u4ECE\u6B7B\u4EA1\u3002",
      spell_zhongnian: "\u91CD\u78BE",
      spell_zhongnian_info: "\u9020\u6210X\u70B9\u4F24\u5BB3\uFF0CX\u4E3A\u5DF2\u53D7\u4F24\u7684\u53CB\u65B9\u89D2\u8272\u6570\u4E14\u4E0D\u8D85\u8FC73\u3002",
      spell_zhandounuhuo: "\u6218\u6597\u6012\u706B",
      spell_zhandounuhuo_info: "\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97X\u5F20\u724C\uFF0CX\u4E3A\u5DF2\u53D7\u4F24\u7684\u53CB\u65B9\u89D2\u8272\u6570\u3002",
      spell_chongfeng: "\u51B2\u950B",
      spell_chongfeng_info: "\u4EE4\u4E00\u540D\u6B66\u5C06\u724C\u80CC\u9762\u671D\u4E0A\u7684\u53CB\u65B9\u968F\u4ECE\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u6B66\u5C06\u724C\u7FFB\u81F3\u6B63\u9762\u3002",
      spell_fuchoudaji: "\u590D\u4EC7\u6253\u51FB",
      spell_fuchoudaji_info: "\u5BF9\u6240\u6709\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E2\uFF0C\u6539\u4E3A\u9020\u62103\u70B9\u4F24\u5BB3\u3002",
      spell_kuangbao: "\u72C2\u66B4",
      spell_kuangbao_info: "\u4EE4\u4E00\u540D\u5DF2\u53D7\u4F24\u7684\u53CB\u65B9\u968F\u4ECE\u6478\u56DB\u5F20\u724C\u3002",
      spell_yingyongdaji: "\u82F1\u52C7\u6253\u51FB",
      spell_yingyongdaji_info: "\u4EE4\u4E00\u540D\u654C\u65B9\u89D2\u8272\u5BF9\u4F60\u9020\u62102\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u5BF9\u5176\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
      spell_dubiao: "\u6BD2\u9556",
      spell_dubiao_info: "\u5BF9\u4E00\u540D\u968F\u673A\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      spell_qiangfengsheji: "\u5F3A\u98CE\u5C04\u51FB",
      spell_qiangfengsheji_info: "\u5BF9\u4E24\u540D\u654C\u65B9\u968F\u4ECE\u5404\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u5E76\u5F03\u7F6E\u5176\u4E24\u5F20\u624B\u724C\u3002",
      spell_tanxianmao: "\u63A2\u9669\u5E3D",
      hunter_tanxianmao: "\u63A2\u9669\u5E3D",
      hunter_tanxianmao_info: "\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u5C06\u4E00\u5F20\u63A2\u9669\u5E3D\u7F6E\u5165\u4E3B\u5C06\u7684\u624B\u724C\u3002",
      spell_tanxianmao_info: "\u4EE4\u4E00\u540D\u53CB\u65B9\u968F\u4ECE\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u5F53\u8BE5\u968F\u4ECE\u6B7B\u4EA1\u65F6\uFF0C\u5C06\u4E00\u5F20\u63A2\u9669\u5E3D\u7F6E\u5165\u4F60\u7684\u624B\u724C\u3002",
      spell_shalumingling: "\u6740\u622E\u547D\u4EE4",
      spell_shalumingling_info: "\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u5982\u679C\u4F60\u63A7\u5236\u4EFB\u4F55\u91CE\u517D\uFF0C\u5219\u6539\u4E3A\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
      spell_zhuizongshu: "\u8FFD\u8E2A\u672F",
      spell_zhuizongshu_info: "\u4ECE\u724C\u5E93\u4E2D\u968F\u673A\u9009\u62E9\u4E09\u5F20\u724C\uFF0C\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u5F20\u3002",
      spell_tianjiangzhuqun: "\u5929\u964D\u86DB\u7FA4",
      spell_tianjiangzhuqun_info: "\u53EC\u5524\u4E09\u53EA\u7ED3\u7F51\u86DB\u3002",
      spell_lierenyinji: "\u730E\u4EBA\u5370\u8BB0",
      spell_lierenyinji_info: "\u5C06\u4E00\u540D\u968F\u4ECE\u7684\u4F53\u529B\u4E0A\u9650\u964D\u81F31\u3002",
      spell_kuaisusheji: "\u5FEB\u901F\u5C04\u51FB",
      spell_kuaisusheji_info: "\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
      spell_guanmenfanggou: "\u5173\u95E8\u653E\u72D7",
      spell_guanmenfanggou_info: "\u6BCF\u6709\u4E00\u540D\u654C\u65B9\u968F\u4ECE\uFF0C\u4FBF\u53EC\u5524\u4E00\u53EA\u730E\u72D7\u3002",
      spell_zhaohuanchongwu: "\u52A8\u7269\u4F19\u4F34",
      spell_zhaohuanchongwu_info: "\u968F\u673A\u53EC\u5524\u4E00\u53EA\u91CE\u517D\u3002",
      spell_zidanshangtang: "\u5B50\u5F39\u4E0A\u819B",
      spell_zidanshangtang_info: "\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u730E\u4EBA\u804C\u4E1A\u6CD5\u672F\u724C\uFF0C\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u4E0A\u819B\u3017\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
      spell_duochongsheji: "\u591A\u91CD\u5C04\u51FB",
      spell_duochongsheji_info: "\u5BF9\u4E24\u540D\u968F\u673A\u654C\u65B9\u968F\u4ECE\u5404\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
      stone_liegou: "\u730E\u72D7",
      hunter_zidanshangtang: "\u4E0A\u819B",
      hunter_zidanshangtang_bg: "\u819B",
      hunter_zidanshangtang_info: "\u6BCF\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u6CD5\u672F\u724C\uFF0C\u4FBF\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u730E\u4EBA\u804C\u4E1A\u6CD5\u672F\u724C\u3002",
      spell_zuzhou: "\u8BC5\u5492",
      spell_zuzhou_info: "\u5C06\u76EE\u6807\u968F\u4ECE\u7FFB\u9762\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
      spell_xishengqiyue: "\u727A\u7272\u5951\u7EA6",
      spell_xishengqiyue_info: "\u4EE4\u53CC\u65B9\u5404\u4E00\u540D\u968F\u4ECE\u7ACB\u5373\u6B7B\u4EA1\u3002",
      spell_xiaoguibaopo: "\u5C0F\u9B3C\u7206\u7834",
      spell_xiaoguibaopo_info: "\u5BF9\u4E00\u540D\u968F\u4ECE\u9020\u62101~3\u70B9\u4F24\u5BB3\uFF0C\u6BCF\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u4FBF\u53EC\u5524\u4E00\u53EA\u5C0F\u9B3C\u3002",
      spell_anyinglieyan: "\u6697\u5F71\u88C2\u7130",
      spell_anyinglieyan_info: "\u6740\u6B7B\u4E00\u540D\u53CB\u65B9\u968F\u4ECE\uFF0C\u5E76\u5BF9\u6240\u6709\u654C\u65B9\u968F\u4ECE\u9020\u6210\u7B49\u4E8E\u5176\u4F53\u529B\u503C\u7684\u4F24\u5BB3\u3002",
      spell_liliangdaijia: "\u529B\u91CF\u4EE3\u4EF7",
      spell_liliangdaijia_info: "\u4EE4\u4E00\u540D\u53CB\u65B9\u968F\u4ECE\u6478\u56DB\u5F20\u724C\uFF0C\u5C06\u4F53\u529B\u503C\u53D8\u4E3A5\uFF0C\u5E76\u5728\u5176\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u540E\u6B7B\u4EA1\u3002",
      spell_emozhinu: "\u6076\u9B54\u4E4B\u6012",
      spell_emozhinu_info: "\u5BF9\u6240\u6709\u968F\u4ECE\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
      spell_emozhixin: "\u6076\u9B54\u4E4B\u5FC3",
      spell_emozhixin_info: "\u5BF9\u4E00\u540D\u654C\u65B9\u968F\u4ECE\u9020\u62104\u70B9\u4F24\u5BB3\uFF0C\u6216\u4EE4\u4E00\u540D\u53CB\u65B9\u968F\u4ECE\u6478\u56DB\u5F20\u724C\u3002",
      spell_ansezhadan: "\u6697\u8272\u70B8\u5F39",
      spell_ansezhadan_info: "\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
      spell_fushishu: "\u8150\u8680\u672F",
      warlock_fushishu: "\u8150\u8680",
      warlock_fushishu_info: "\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u540E\u6B7B\u4EA1\u3002",
      spell_fushishu_info: "\u4EE4\u4E00\u540D\u654C\u65B9\u968F\u4ECE\u4E8E\u5176\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u540E\u6B7B\u4EA1\u3002",
      spell_heianqiyue: "\u9ED1\u6697\u5951\u7EA6",
      spell_heianqiyue_info: "\u968F\u673A\u4EE4\u4E24\u540D\u654C\u65B9\u968F\u4ECE\u6B7B\u4EA1\uFF0C\u968F\u673A\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u3002",
      spell_linghunhongxi: "\u7075\u9B42\u8679\u5438",
      spell_linghunhongxi_info: "\u4EE4\u4E00\u540D\u968F\u4ECE\u6B7B\u4EA1\uFF0C\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      spell_siwangchanrao: "\u6B7B\u4EA1\u7F20\u7ED5",
      spell_siwangchanrao_info: "\u5BF9\u4E00\u540D\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u82E5\u8BE5\u968F\u4ECE\u6B7B\u4EA1\uFF0C\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u3002",
      spell_wuyashenxiang: "\u4E4C\u9E26\u795E\u50CF",
      spell_wuyashenxiang_info: "\u4ECE\u4E09\u5F20\u6CD5\u672F\u724C\u6216\u968F\u4ECE\u724C\u4E2D\u9009\u62E9\u4E00\u5F20\u52A0\u5165\u624B\u724C\u3002",
      spell_huotigenxu: "\u6D3B\u4F53\u6839\u987B",
      spell_huotigenxu_info: "\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u6216\u53EC\u5524\u4E24\u4E2A\u6811\u82D7\u3002",
      spell_hengsao: "\u6A2A\u626B",
      spell_hengsao_info: "\u5BF9\u4E00\u540D\u654C\u65B9\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u5BF9\u5176\u4ED6\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      spell_yexingchengzhang: "\u91CE\u6027\u6210\u957F",
      spell_yexingchengzhang_info: "\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u83B7\u5F97\u4E09\u70B9\u989D\u5916\u884C\u52A8\u503C\u3002",
      spell_ziranzhili: "\u81EA\u7136\u4E4B\u529B",
      spell_ziranzhili_info: "\u53EC\u5524\u4E09\u4E2A\u81EA\u7206\u6811\u4EBA\u3002",
      spell_yemanpaoxiao: "\u91CE\u86EE\u5486\u54EE",
      spell_yemanpaoxiao_bg: "\u5486",
      spell_yemanpaoxiao2: "\u5486\u54EE",
      spell_yemanpaoxiao_info: "\u6240\u6709\u53CB\u65B9\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3+1\uFF0C\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u3002",
      spell_conglinzhihun: "\u4E1B\u6797\u4E4B\u9B42",
      druid_conglinzhihun: "\u6811\u9B42",
      druid_conglinzhihun_info: "\u4F60\u6B7B\u4EA1\u540E\u53EC\u5524\u4E00\u4E2A\u6811\u4EBA\u3002",
      spell_conglinzhihun_info: "\u4EE4\u6240\u6709\u53CB\u65B9\u968F\u4ECE\u83B7\u5F97\u6280\u80FD\u6811\u9B42\uFF08\u4F60\u6B7B\u4EA1\u540E\u53EC\u5524\u4E00\u4E2A\u6811\u4EBA\uFF09\u3002",
      spell_ziyang: "\u6ECB\u517B",
      spell_ziyang_info: "\u4E0B\u4E2A\u51FA\u724C\u5F00\u59CB\u9636\u6BB5\u83B7\u5F974\u70B9\u989D\u5916\u884C\u52A8\u503C\uFF0C\u6216\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E09\u5F20\u724C\u3002",
      spell_fugen: "\u8150\u6839",
      spell_fugen_info: "\u4EE4\u4E00\u540D\u968F\u4ECE\u6B7B\u4EA1\uFF0C\u5C06\u4E00\u5F20\u968F\u673A\u968F\u4ECE\u7F6E\u5165\u5BF9\u624B\u7684\u624B\u724C\u3002",
      spell_xingchenzhuiluo: "\u661F\u8FB0\u5760\u843D",
      spell_xingchenzhuiluo_info: "\u5BF9\u4E00\u540D\u654C\u65B9\u968F\u4ECE\u9020\u62105\u70B9\u4F24\u5BB3\uFF0C\u6216\u5BF9\u6240\u6709\u654C\u65B9\u968F\u4ECE\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
      spell_fennu: "\u6124\u6012",
      spell_fennu_info: "\u5BF9\u4E00\u540D\u968F\u4ECE\u9020\u62102\u70B9\u4F24\u5BB3\uFF0C\u6216\u9020\u62101\u70B9\u4F24\u5BB3\u5E76\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u3002",
      spell_heiandiyu: "\u9ED1\u6697\u4F4E\u8BED",
      spell_heiandiyu_info: "\u53EC\u5524\u82E5\u5E72\u4E2A\u5C0F\u7CBE\u7075\u76F4\u5230\u4F60\u7684\u968F\u4ECE\u6570\u8FBE\u52304\uFF1B\u6216\u4EE4\u4E00\u540D\u968F\u4ECE\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E09\u5F20\u724C\u3002",
      druid_yexingchengzhang: "\u6210\u957F",
      druid_yexingchengzhang_bg: "\u957F",
      druid_yexingchengzhang_info: "\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u83B7\u5F97\u4E09\u70B9\u989D\u5916\u884C\u52A8\u503C\u3002",
      druid_ziyang: "\u6ECB\u517B",
      druid_ziyang_bg: "\u517B",
      druid_ziyang_info: "\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u83B7\u5F97\u56DB\u70B9\u989D\u5916\u884C\u52A8\u503C\u3002",
      stone_shumiao: "\u6811\u82D7",
      stone_shuren: "\u81EA\u7206\u6811\u4EBA",
      stone_shurenx: "\u6811\u4EBA",
      stone_shurenxx: "\u5632\u8BBD\u6811\u4EBA",
      stone_zibao: "\u81EA\u7206",
      stone_zibao_info: "\u7ED3\u5408\u7ED3\u675F\u540E\u7ACB\u5373\u6B7B\u4EA1\u3002",
      spell_cigu: "\u523A\u9AA8",
      spell_cigu_info: "\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u533A\u5185\u7684\u724C\u4EE4\u4F24\u5BB3+1\u3002",
      spell_jianrenluanwu: "\u5251\u5203\u4E71\u821E",
      spell_jianrenluanwu_info: "\u5F03\u7F6E\u4F60\u7684\u6B66\u5668\u724C\uFF0C\u5E76\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      spell_daoshan: "\u5200\u6247",
      spell_daoshan_info: "\u5BF9\u6240\u6709\u654C\u65B9\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u3002",
      spell_sijidaifa: "\u4F3A\u673A\u5F85\u53D1",
      spell_sijidaifa_info: "\u4F60\u4F7F\u7528\u4E0B\u4E00\u5F20\u6CD5\u672F\u724C\u65F6\u83B7\u5F97X\u70B9\u884C\u52A8\u503C\uFF0CX\u4E3A\u8BE5\u6CD5\u672F\u7684\u884C\u52A8\u503C\u6D88\u8017\u4E14\u4E0D\u8D85\u8FC73\u3002",
      spell_cisha: "\u523A\u6740",
      spell_cisha_info: "\u6740\u6B7B\u4E00\u540D\u968F\u4ECE\u3002",
      spell_modaoyou: "\u78E8\u5200\u6CB9",
      spell_modaoyou_info: "\u4EE4\u4F60\u4E0B\u4E00\u6B21\u5251\u5203\u4E71\u821E\u9020\u6210\u7684\u4F24\u5BB3+1\uFF0C\u5E76\u4E0E\u4E00\u540D\u968F\u673A\u53CB\u65B9\u968F\u4ECE\u5404\u6478\u4E24\u5F20\u724C\u3002",
      spell_mengun: "\u95F7\u68CD",
      spell_mengun_info: "\u4EE4\u4E00\u540D\u654C\u65B9\u968F\u4ECE\u6B7B\u4EA1\uFF08\u4E0D\u89E6\u53D1\u6B7B\u4EA1\u6280\u80FD\uFF09\uFF0C\u5C06\u4E00\u5F20\u8BE5\u968F\u4ECE\u7684\u590D\u5236\u7F6E\u5165\u5BF9\u624B\u7684\u624B\u724C\u3002",
      spell_anzhongpohuai: "\u6697\u4E2D\u7834\u574F",
      spell_anzhongpohuai_info: "\u968F\u673A\u6740\u6B7B\u4E00\u540D\u654C\u65B9\u968F\u4ECE\uFF0C\u968F\u673A\u5F03\u7F6E\u654C\u65B9\u7684\u4E00\u5F20\u88C5\u5907\u724C\u3002",
      spell_beici: "\u80CC\u523A",
      spell_beici_info: "\u4EE4\u4E00\u540D\u672A\u53D7\u4F24\u7684\u968F\u4ECE\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      spell_weijisifu: "\u5371\u673A\u56DB\u4F0F",
      spell_zhumo: "\u86DB\u9B54",
      stone_zhumo: "\u86DB\u9B54",
      spell_zhumo_info: "\u6BCF\u5F53\u8BE5\u724C\u88AB\u5F03\u7F6E\uFF0C\u4E3A\u4F60\u7684\u5BF9\u624B\u53EC\u5524\u4E00\u53EA\u86DB\u9B54\u3002",
      spell_weijisifu_info: "\u5C06\u4E09\u5F20\u86DB\u9B54\u724C\u6D17\u5165\u5BF9\u624B\u7684\u724C\u5E93\uFF1B\u6BCF\u5F53\u4E00\u540D\u89D2\u8272\u5F03\u7F6E\u86DB\u9B54\u724C\uFF0C\u4E3A\u5176\u5BF9\u624B\u53EC\u5524\u4E00\u53EA\u86DB\u9B54\u3002",
      spell_piaoqie: "\u527D\u7A83",
      spell_piaoqie_info: "\u590D\u5236\u4E24\u5F20\u5BF9\u624B\u724C\u5E93\u4E2D\u7684\u724C\u52A0\u5165\u4F60\u7684\u624B\u724C\u3002",
      spell_jipao: "\u75BE\u8DD1",
      spell_jipao_info: "\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u56DB\u5F20\u724C\u3002",
      spell_fengxian: "\u5949\u732E",
      spell_fengxian_info: "\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      spell_fuchouzhinu: "\u590D\u4EC7\u4E4B\u6012",
      spell_fuchouzhinu_info: "\u9020\u62105\u70B9\u4F24\u5BB3\uFF0C\u968F\u673A\u5206\u914D\u5230\u6240\u6709\u654C\u65B9\u968F\u4ECE\u4E0A\u3002",
      spell_shengliaoshu: "\u5723\u7597\u672F",
      spell_shengliaoshu_info: "\u6062\u590D2\u70B9\u4F53\u529B\uFF0C\u6478\u4E24\u5F20\u724C\u3002",
      spell_fennuzhichui: "\u6124\u6012\u4E4B\u9524",
      spell_fennuzhichui_info: "\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u3002",
      spell_zuozhandongyuan: "\u4F5C\u6218\u52A8\u5458",
      spell_zuozhandongyuan_info: "\u53EC\u5524\u4E24\u4E2A\u65B0\u5175\uFF0C\u968F\u673A\u88C5\u5907\u4E00\u628A\u6B66\u5668\u3002",
      spell_liliangzhufu: "\u529B\u91CF\u795D\u798F",
      spell_liliangzhufu_info: "\u4EE4\u4E00\u540D\u968F\u4ECE\u6478\u4E24\u5F20\u724C\u3002",
      spell_jinyingduijue: "\u7CBE\u82F1\u5BF9\u51B3",
      spell_jinyingduijue_info: "\u53CC\u65B9\u5404\u4FDD\u7559\u4F53\u529B\u503C\u6700\u9AD8\u7684\u4E00\u540D\u968F\u4ECE\uFF0C\u7136\u540E\u4EE4\u5176\u4ED6\u968F\u4ECE\u6B7B\u4EA1\u3002",
      spell_shenpan: "\u5BA1\u5224",
      spell_shenpan_info: "\u82E5\u4F60\u7684\u5BF9\u624B\u968F\u4ECE\u6570\u4E0D\u5C11\u4E8E\u4F60\uFF0C\u5219\u968F\u673A\u4EE4\u4E00\u540D\u654C\u65B9\u968F\u4ECE\u6B7B\u4EA1\u3002",
      spell_shenshengfennu: "\u795E\u5723\u6124\u6012",
      spell_shenshengfennu_info: "\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\uFF0C\u5E76\u9020\u6210\u7B49\u540C\u4E8E\u5176\u884C\u52A8\u503C\u6D88\u8017\u7684\u4F24\u5BB3\u3002",
      spell_yongshizhufu: "\u52C7\u58EB\u795D\u798F",
      spell_yongshizhufu_info: "\u4EE4\u4E00\u540D\u968F\u4ECE\u7684\u624B\u724C\u6570\u7FFB\u500D\u3002",
      spell_zhengqianghaosheng: "\u4E89\u5F3A\u597D\u80DC",
      paladin_zhengqianghaosheng: "\u4E89\u5F3A\u597D\u80DC",
      paladin_zhengqianghaosheng_info: "\u5728\u4F60\u7684\u4E0B\u4E00\u51C6\u5907\u9636\u6BB5\uFF0C\u4EE4\u6240\u6709\u53CB\u65B9\u968F\u4ECE\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E00\u5F20\u724C\u3002",
      spell_zhengqianghaosheng_info: "\u5728\u4F60\u7684\u4E0B\u4E00\u51C6\u5907\u9636\u6BB5\uFF0C\u4EE4\u6240\u6709\u53CB\u65B9\u968F\u4ECE\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E00\u5F20\u724C\u3002",
      spell_zhihuizhufu: "\u667A\u6167\u795D\u798F",
      paladin_zhihuizhufu: "\u667A\u6167\u795D\u798F",
      spell_zhihuizhufu_info: "\u9009\u62E9\u4E00\u540D\u968F\u4ECE\uFF0C\u5728\u5176\u6BCF\u4E2A\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u3002",
      spell_fengnu: "\u98CE\u6012",
      shaman_fengnu: "\u98CE\u6012",
      shaman_fengnu_info: "\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u56DE\u5408\u3002",
      spell_fengnu_info: "\u4EE4\u4E00\u540D\u968F\u4ECE\u83B7\u5F97\u6280\u80FD\u98CE\u6012\uFF08\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u56DE\u5408\uFF09\u3002",
      spell_rongyanbaolie: "\u7194\u5CA9\u7206\u88C2",
      spell_rongyanbaolie_info: "\u9020\u62103\u70B9\u706B\u7130\u4F24\u5BB3\uFF0C\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      spell_shihuawuqi: "\u77F3\u5316\u6B66\u5668",
      shaman_shihuawuqi: "\u5145\u80FD",
      shaman_shihuawuqi_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002",
      spell_shihuawuqi_info: "\u4EE4\u4E00\u540D\u53CB\u65B9\u968F\u4ECE\u83B7\u5F97\u6280\u80FD\u5145\u80FD\uFF08\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\uFF09\uFF0C\u76F4\u5230\u4F60\u7684\u4E0B\u4E00\u56DE\u5408\u5F00\u59CB\u3002",
      spell_xianzuzhaohuan: "\u5148\u7956\u53EC\u5524",
      spell_xianzuzhaohuan_info: "\u53CC\u65B9\u5404\u5C06\u624B\u724C\u4E2D\u7684\u4E00\u5F20\u968F\u673A\u968F\u4ECE\u724C\u7F6E\u5165\u6218\u573A\u3002",
      spell_xianzuzhihun: "\u5148\u7956\u4E4B\u9B42",
      shaman_xianzuzhihun: "\u8F6C\u751F",
      shaman_xianzuzhihun_info: "\u4F60\u6B7B\u4EA1\u540E\uFF0C\u53EC\u5524\u4E00\u4E2A\u81EA\u8EAB\u7684\u590D\u5236\u3002",
      spell_xianzuzhihun_info: "\u4EE4\u4E00\u540D\u968F\u4ECE\u83B7\u5F97\u6280\u80FD\u8F6C\u751F\uFF08\u4F60\u6B7B\u4EA1\u540E\uFF0C\u53EC\u5524\u4E00\u4E2A\u81EA\u8EAB\u7684\u590D\u5236\uFF09\u3002",
      spell_xianzuzhishi: "\u5148\u7956\u77E5\u8BC6",
      shaman_xianzuzhishi: "\u5148\u7956\u77E5\u8BC6",
      shaman_xianzuzhishi_info: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-1\u3002",
      spell_xianzuzhishi_info: "\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E24\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-1\uFF08\u591A\u6B21\u4F7F\u7528\u4E0D\u53E0\u52A0\uFF09\u3002",
      spell_lianhuanbaolie: "\u8FDE\u73AF\u7206\u88C2",
      spell_lianhuanbaolie_info: "\u9020\u62101~2\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
      spell_shandianfengbao: "\u95EA\u7535\u98CE\u66B4",
      spell_shandianfengbao_info: "\u5BF9\u6240\u6709\u654C\u65B9\u968F\u4ECE\u9020\u62101~2\u70B9\u4F24\u5BB3\u3002",
      spell_yaoshu: "\u5996\u672F",
      spell_yaoshu_info: "\u5C06\u4E00\u4E2A\u968F\u4ECE\u53D8\u6210\u4E00\u53EA\u9752\u86D9\u3002",
      spell_yexinglanghun: "\u91CE\u6027\u72FC\u9B42",
      spell_yexinglanghun_info: "\u53EC\u5524\u4E24\u4E2A\u5E7D\u7075\u72FC\u3002",
      spell_shixue: "\u55DC\u8840",
      spell_shixue_info: "\u6240\u6709\u53CB\u65B9\u968F\u4ECE\u6478\u4E24\u5F20\u724C\u3002",
      spell_chazhuangshandian: "\u53C9\u72B6\u95EA\u7535",
      spell_chazhuangshandian_info: "\u5BF9\u4E24\u4E2A\u968F\u673A\u654C\u65B9\u968F\u4ECE\u5404\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
      stone_qingwa: "\u9752\u86D9",
      stone_youlinglang: "\u5E7D\u7075\u72FC",
      stone_jingxiang: "\u955C\u50CF",
      stone_jingxiang_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\u3002",
      shaman_qingwa: "\u9752\u86D9",
      shaman_qingwa_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\u3002",
      stone_xiaojingling: "\u5C0F\u7CBE\u7075",
      spell_laojiuhuoba: "\u8001\u65E7\u706B\u628A",
      spell_laojiuhuoba_info: "\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u5C06\u4E00\u5F20\u70BD\u70ED\u706B\u628A\u7F6E\u5165\u4F60\u7684\u724C\u5E93\u3002",
      spell_chirehuoba: "\u70BD\u70ED\u706B\u628A",
      spell_chirehuoba_info: "\u9020\u62102\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      spell_canying: "\u6B8B\u5F71",
      spell_canying_info: "\u590D\u5236\u4F60\u7684\u6240\u6709\u968F\u4ECE\uFF0C\u5E76\u5C06\u5176\u7F6E\u5165\u4F60\u7684\u624B\u724C\u3002",
      spell_yanbaoshu: "\u708E\u7206\u672F",
      spell_yanbaoshu_info: "\u9020\u62104\u70B9\u706B\u7130\u4F24\u5BB3\uFF08\u82E5\u76EE\u6807\u4E3A\u4E3B\u5C06\uFF0C\u4F24\u5BB3\u4E0D\u80FD\u8D85\u8FC7\u76EE\u6807\u7684\u5F53\u524D\u4F53\u529B\u503C\uFF09\u3002",
      spell_jingxiang: "\u955C\u50CF",
      spell_jingxiang_info: "\u53EC\u5524\u4E24\u4E2A\u5177\u6709\u5632\u8BBD\u4E14\u6478\u724C\u9636\u6BB5\u4E0D\u6478\u724C\u7684\u968F\u4ECE\u3002",
      spell_aoshufeidan: "\u5965\u672F\u98DE\u5F39",
      spell_aoshufeidan_info: "\u9020\u62103\u70B9\u4F24\u5BB3\uFF0C\u968F\u4ECE\u5206\u914D\u5230\u6240\u6709\u654C\u65B9\u968F\u4ECE\u4E0A\u3002",
      spell_hanbingpingzhang: "\u5BD2\u51B0\u5C4F\u969C",
      mage_hanbingpingzhang: "\u5BD2\u51B0\u5C4F\u969C",
      mage_hanbingpingzhang_info: "\u4F53\u529B\u503C\u4E0D\u80FD\u964D\u52302\u4EE5\u5185\u3002",
      spell_hanbingpingzhang_info: "\u4EE4\u4E00\u540D\u89D2\u8272\u7684\u4F53\u529B\u503C\u4E0D\u80FD\u964D\u52302\u4EE5\u5185\uFF0C\u76F4\u5230\u4F60\u7684\u4E0B\u4E00\u56DE\u5408\u5F00\u59CB\u3002",
      spell_hanbingjian: "\u5BD2\u51B0\u7BAD",
      spell_hanbingjian_info: "\u5BF9\u4E00\u4E2A\u968F\u4ECE\u9020\u62102\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u5C06\u5176\u7FFB\u9762\u3002",
      spell_lieyanfengbao: "\u70C8\u7130\u98CE\u66B4",
      spell_lieyanfengbao_info: "\u5BF9\u6240\u6709\u654C\u65B9\u968F\u4ECE\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
      spell_baofengxue: "\u66B4\u98CE\u96EA",
      spell_baofengxue_info: "\u5BF9\u6240\u6709\u654C\u65B9\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u5C06\u5176\u7FFB\u9762\u3002",
      spell_aoshuzhihui: "\u5965\u672F\u667A\u6167",
      spell_aoshuzhihui_info: "\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E24\u5F20\u724C\u3002",
      spell_bianxingshu: "\u53D8\u5F62\u672F",
      spell_bianxingshu_info: "\u5C06\u4E00\u4E2A\u968F\u4ECE\u53D8\u6210\u4E00\u53EA\u7EF5\u7F8A\u3002",
      spell_huoqiushu: "\u706B\u7403\u672F",
      spell_huoqiushu_info: "\u9020\u62103\u70B9\u706B\u7130\u4F24\u5BB3\uFF08\u82E5\u76EE\u6807\u4E3A\u4E3B\u5C06\uFF0C\u4F24\u5BB3\u4E0D\u80FD\u8D85\u8FC7\u76EE\u6807\u7684\u5F53\u524D\u4F53\u529B\u503C\uFF09\u3002",
      stone_mianyang: "\u7EF5\u7F8A",
      mage_mianyang: "\u7EF5\u7F8A",
      mage_mianyang_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0D\u80FD\u4F7F\u7528\u3010\u6740\u3011\u3002",
      stone_beijunmushi: "\u5317\u90E1\u7267\u5E08",
      stone_guangyaozhizi: "\u5149\u8000\u4E4B\u5B50",
      stone_longmianjiaoguan: "\u9F99\u7720\u6559\u5B98",
      stone_linghunjisi: "\u7075\u9B42\u796D\u53F8",
      stone_guanliyuan: "\u7BA1\u7406\u5458",
      stone_heianjiaotu: "\u9ED1\u6697\u6559\u5F92",
      stone_shengdianzhishi: "\u5723\u6BBF\u6267\u4E8B",
      stone_suoxiaojishi: "\u7F29\u5C0F\u6280\u5E08",
      stone_anyingzisi: "\u6697\u5F71\u5B50\u55E3",
      stone_guangmingquan: "\u5149\u660E\u6CC9",
      stone_muguangchulong: "\u66AE\u5149\u96CF\u9F99",
      stone_shenshengyongshi: "\u795E\u5723\u52C7\u58EB",
      priest_puzhao: "\u666E\u7167",
      priest_puzhao_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u53CB\u65B9\u968F\u4ECE\u589E\u52A02\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u3002",
      priest_suoxiao: "\u7F29\u5C0F",
      priest_suoxiao_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u968F\u4ECE\u51CF\u5C112\u70B9\u4F53\u529B\u4E0A\u9650\uFF08\u4E0D\u80FD\u5C0F\u4E8E1)\u3002",
      priest_shengshui: "\u5723\u6C34",
      priest_shengshui_info: "\u4F60\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\uFF1B\u5728\u4F60\u7684\u51C6\u5907\u9636\u6BB5\uFF0C\u4EE4\u4E00\u540D\u968F\u673A\u53CB\u65B9\u89D2\u8272\u56DE\u590D2\u70B9\u4F53\u529B\u3002",
      priest_muguang: "\u66AE\u5149",
      priest_muguang_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u82E5\u4E3B\u5C06\u624B\u724C\u4E2D\u6709\u968F\u4ECE\u724C\uFF0C\u5219\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u3002",
      priest_shixin: "\u8680\u5FC3",
      priest_shixin_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u4F7F\u7528\u4E00\u6B21\u804C\u4E1A\u6280\u80FD\uFF0C\u5BF9\u53CC\u65B9\u4E3B\u5C06\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      priest_shengliao: "\u5723\u7597",
      priest_shengliao_info: "\u6BCF\u5F53\u4E00\u540D\u968F\u4ECE\u56DE\u590D\u4F53\u529B\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u3002",
      priest_guangyao: "\u5149\u8000",
      priest_guangyao_info: "\u6BCF\u5F53\u4F60\u7684\u4F53\u529B\u503C\u53D1\u751F\u6539\u53D8\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
      priest_xundao: "\u8BAD\u5BFC",
      priest_xundao_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u82E5\u5DF1\u65B9\u4E3B\u5C06\u624B\u724C\u4E2D\u6709\u968F\u4ECE\u724C\uFF0C\u5219\u6478\u4E00\u5F20\u724C\u5E76\u83B7\u5F97\u5632\u8BBD\u3002",
      priest_hunwu: "\u9B42\u821E",
      priest_hunwu_info: "\u5DF1\u65B9\u4E3B\u5C06\u7684\u804C\u4E1A\u6280\u80FD\u53CA\u6CD5\u672F\u7684\u6CBB\u7597\u6548\u679C\u6539\u4E3A\u4EE4\u76EE\u6807\u5931\u53BB\u7B49\u91CF\u4F53\u529B\u3002",
      priest_faxian: "\u53D1\u73B0",
      priest_faxian_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u4ECE\u4E09\u5F20\u968F\u673A\u968F\u4ECE\u724C\u4E2D\u9009\u62E9\u4E00\u5F20\u52A0\u5165\u624B\u724C\u3002",
      priest_zhufu: "\u732E\u8EAB",
      priest_zhufu_info: "\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4EE4\u4E00\u540D\u968F\u673A\u53CB\u65B9\u968F\u4ECE\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u3002",
      stone_daomufeizei: "\u76D7\u5893\u532A\u8D3C",
      stone_haidao: "\u6D77\u76D7",
      stone_haidaotoumu: "\u6D77\u76D7\u5934\u76EE",
      stone_cike: "\u523A\u5BA2",
      stone_tegong: "\u7279\u5DE5",
      stone_qiezei: "\u7A83\u8D3C",
      stone_heitieairen: "\u9ED1\u94C1\u77EE\u4EBA",
      stone_duyanhaidao: "\u72EC\u773C\u6D77\u76D7",
      stone_gangtiewushi: "\u521A\u94C1\u6B66\u5E08",
      stone_lifaji: "\u7406\u53D1\u673A",
      stone_shihualong: "\u77F3\u5316\u9F99",
      stone_xiushuihaidao: "\u9508\u6C34\u6D77\u76D7",
      stone_zousishangfan: "\u8D70\u79C1\u5546\u8D29",
      rogue_duxing: "\u72EC\u884C",
      rogue_duxing_info: "\u6BCF\u5F53\u654C\u65B9\u4E3B\u5C06\u53EC\u5524\u4E00\u540D\u968F\u4ECE\uFF0C\u4FBF\u83B7\u5F97\u6F5C\u884C\u3002",
      rogue_shoudao: "\u6388\u9053",
      rogue_shoudao_info: "\u5728\u5DF1\u65B9\u4E3B\u5C06\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4EE4\u4E00\u540D\u968F\u673A\u53CB\u65B9\u968F\u4ECE\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E00\u5F20\u724C\u3002",
      rogue_lifa: "\u7406\u53D1",
      rogue_lifa_info: "\u4E3A\u5DF1\u65B9\u4E3B\u5C06\u88C5\u5907\u4E00\u628A\u6B66\u5668\uFF0C\u82E5\u5DF2\u6709\u6B66\u5668\uFF0C\u6539\u4E3A\u5BF9\u654C\u65B9\u4E3B\u5C06\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      rogue_fusheng: "\u590D\u751F",
      rogue_fusheng_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u4F53\u529B\u503C\u548C\u4F53\u529B\u4E0A\u9650\u53D8\u4E3AX\uFF0CX\u4E3A\u573A\u4E0A\u4F53\u529B\u6700\u9AD8\u7684\u968F\u4ECE\u7684\u4F53\u529B\u503C\u3002",
      rogue_jielue: "\u52AB\u63A0",
      rogue_jielue_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u88C5\u5907\u4E00\u628A\u6B66\u5668\u724C\uFF0C\u6478\u4E24\u5F20\u724C\u3002",
      rogue_jiaoyi: "\u4EA4\u6613",
      rogue_jiaoyi_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\u4EE4\u4F60\u6478\u4E09\u5F20\u724C\u3002",
      rogue_touqie: "\u5077\u7A83",
      rogue_touqie_info: "\u6BCF\u5F53\u4F60\u9020\u6210\u4E00\u6B21\u4F24\u5BB3\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u3002",
      rogue_xunbao: "\u5BFB\u5B9D",
      rogue_xunbao_info: "\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u5C06\u4E00\u5F20\u4F3A\u673A\u884C\u53D1\u7F6E\u4E8E\u5DF1\u65B9\u4E3B\u5C06\u7684\u624B\u724C\u3002",
      rogue_cisha: "\u523A\u6740",
      rogue_cisha_info: "\u6BCF\u5F53\u4F60\u5BF9\u4E00\u540D\u968F\u4ECE\u9020\u6210\u4F24\u5BB3\uFF0C\u53D7\u4F24\u5BB3\u968F\u4ECE\u7ACB\u5373\u6B7B\u4EA1\u3002",
      rogue_touxi: "\u5077\u88AD",
      rogue_touxi_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u533A\u5185\u7684\u724C\u5E76\u5BF9\u4E00\u540D\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      rogue_qiancang: "\u6F5C\u85CF",
      rogue_qiancang_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5BF9\u6240\u6709\u672A\u53D7\u4F24\u5BB3\u7684\u654C\u65B9\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      rogue_zhaomu: "\u7ED3\u4F19",
      rogue_zhaomu_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u53EC\u5524\u4E00\u4E2A\u6D77\u76D7\u3002",
      stone_zhihuiguan: "\u6307\u6325\u5B98",
      stone_jiangong: "\u76D1\u5DE5",
      stone_yuanhou: "\u733F\u7334",
      stone_chidunshinv: "\u6301\u76FE\u4F8D\u5973",
      stone_zhujiashi: "\u94F8\u7532\u5E08",
      stone_kuangzhanshi: "\u72C2\u6218\u58EB",
      stone_heiyaoyaoshou: "\u9ED1\u66DC\u5996\u517D",
      stone_honglongyongshi: "\u7EA2\u9F99\u52C7\u58EB",
      stone_peilianshi: "\u966A\u7EC3\u5E08",
      stone_jingyingweishi: "\u7CBE\u82F1\u536B\u58EB",
      stone_shengjiachong: "\u5723\u7532\u866B",
      stone_mengmaren: "\u731B\u72B8\u4EBA",
      stone_zhifuzhe: "\u63B7\u65A7\u8005",
      warrior_heiyao: "\u9ED1\u66DC",
      warrior_heiyao_info: "\u5728\u5DF1\u65B9\u4E3B\u5C06\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u53EC\u5524\u4E00\u53EA\u5723\u7532\u866B\u3002",
      warrior_peilian: "\u966A\u7EC3",
      warrior_peilian_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u968F\u4ECE\u83B7\u5F97\u5632\u8BBD\u3002",
      warrior_fenyong: "\u594B\u52C7",
      warrior_fenyong_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u82E5\u5DF1\u65B9\u4E3B\u5C06\u624B\u724C\u4E2D\u6709\u968F\u4ECE\u724C\uFF0C\u5219\u83B7\u5F97\u51B2\u950B\u3002",
      warrior_chuanci: "\u7A7F\u523A",
      warrior_chuanci_info: "\u6BCF\u5F53\u4F60\u5BF9\u4E00\u540D\u654C\u65B9\u968F\u4ECE\u9020\u6210\u4F24\u5BB3\uFF0C\u5BF9\u53E6\u4E00\u540D\u968F\u673A\u654C\u65B9\u968F\u4ECE\u9020\u6210\u7B49\u91CF\u7684\u4F24\u5BB3\u3002",
      warrior_zhifu: "\u63B7\u65A7",
      warrior_zhifu_info: "\u6BCF\u5F53\u4F60\u53D7\u5230\u4E00\u6B21\u4F24\u5BB3\uFF0C\u5BF9\u654C\u65B9\u4E3B\u5C06\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      warrior_tongling: "\u7EDF\u9886",
      warrior_tongling_info: "\u6BCF\u5F53\u4F60\u53EC\u5524\u4E00\u4E2A\u521D\u59CB\u624B\u724C\u6570\u4E0D\u5927\u4E8E2\u7684\u968F\u4ECE\uFF0C\u4EE4\u5176\u83B7\u5F97\u51B2\u950B\u3002",
      warrior_baoluan: "\u66B4\u4E71",
      warrior_baoluan_info: "\u6BCF\u5F53\u4E00\u540D\u968F\u4ECE\u53D7\u5230\u4E00\u6B21\u4F24\u5BB3\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
      warrior_jiangong: "\u76D1\u5DE5",
      warrior_jiangong_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u5BF9\u4E00\u540D\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u4EE4\u8BE5\u968F\u4ECE\u6478\u4E24\u5F20\u724C\u3002",
      warrior_zhujia: "\u94F8\u7532",
      warrior_zhujia_info: "\u6BCF\u5F53\u4F60\u53D7\u5230\u4E00\u6B21\u4F24\u5BB3\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u83B7\u5F971\u70B9\u62A4\u7532\u3002",
      warrior_tidun: "\u63D0\u76FE",
      warrior_tidun_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u83B7\u5F972\u70B9\u62A4\u7532\u3002",
      stone_lieyanxiaogui: "\u70C8\u7130\u5C0F\u9B3C",
      stone_xiaoguishouling: "\u5C0F\u9B3C\u9996\u9886",
      stone_kongjuzhanma: "\u6050\u60E7\u6218\u9A6C",
      stone_morishouwei: "\u672B\u65E5\u5B88\u536B",
      stone_xukongxingzhe: "\u865A\u7A7A\u884C\u8005",
      stone_diyuhuo: "\u5730\u72F1\u706B",
      stone_diyuhuox: "\u5730\u72F1\u706B",
      stone_xiaogui: "\u5C0F\u9B3C",
      stone_heishitanfan: "\u9ED1\u5E02\u644A\u8D29",
      stone_zhaohuanzhe: "\u53EC\u5524\u8005",
      stone_meimo: "\u9B45\u9B54",
      stone_tongkunvwang: "\u75DB\u82E6\u5973\u738B",
      stone_xukongkongmo: "\u865A\u7A7A\u6050\u9B54",
      stone_fukongmoyan: "\u6D6E\u7A7A\u9B54\u773C",
      warlock_anyu: "\u6697\u8BED",
      warlock_anyu_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u4ECE\u4E09\u5F20\u968F\u673A\u7684\u884C\u52A8\u503C\u6D88\u8017\u4E3A1\u7684\u724C\u4E2D\u9009\u62E9\u4E00\u5F20\u52A0\u5165\u624B\u724C\u3002",
      warlock_zhaohuan: "\u53EC\u5524",
      warlock_zhaohuan_info: "\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u5C06\u624B\u724C\u4E2D\u7684\u4E00\u5F20\u968F\u673A\u968F\u4ECE\u724C\u7F6E\u5165\u6218\u573A\u3002",
      warlock_huanmeng: "\u5E7B\u68A6",
      warlock_huanmeng_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002",
      warlock_tongku: "\u75DB\u82E6",
      warlock_tongku_info: "\u6BCF\u5F53\u4F60\u9020\u6210\u4E00\u6B21\u4F24\u5BB3\uFF0C\u4EE4\u5DF1\u65B9\u4E3B\u5C06\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      warlock_tunshi: "\u541E\u566C",
      warlock_tunshi_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u987B\u4EE4\u4E00\u540D\u5176\u4ED6\u53CB\u65B9\u968F\u4ECE\u6B7B\u4EA1\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5176\u5168\u90E8\u7684\u624B\u724C\u548C\u4F53\u529B\u503C\u3002",
      warlock_shijie: "\u89C6\u754C",
      warlock_shijie_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u53D7\u5230\u4E00\u6B21\u4F24\u5BB3\uFF0C\u4F60\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E00\u5F20\u724C\u3002",
      warlock_nonghuo: "\u5F04\u706B",
      warlock_nonghuo_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5BF9\u5DF1\u65B9\u4E3B\u5C06\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      warlock_zhaogui: "\u53EC\u9B3C",
      warlock_zhaogui_info: "\u6BCF\u5F53\u4F60\u53D7\u5230\u4E00\u6B21\u4F24\u5BB3\uFF0C\u53EC\u5524\u4E00\u4E2A\u5C0F\u9B3C\u3002",
      warlock_yongsheng: "\u6C38\u751F",
      warlock_yongsheng_info: "\u4F60\u6B7B\u4EA1\u540E\uFF0C\u53EC\u5524\u4E00\u5339\u6050\u60E7\u6218\u9A6C\u3002",
      warlock_yuhuo: "\u72F1\u706B",
      warlock_yuhuo_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5BF9\u6240\u6709\u5176\u4ED6\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      warlock_zaihuo: "\u707E\u7978",
      warlock_zaihuo_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u968F\u673A\u5F03\u7F6E\u4E3B\u5C06\u7684\u4E24\u5F20\u624B\u724C\u3002",
      stone_hudunren: "\u62A4\u76FE\u4EBA",
      stone_junxuguan: "\u519B\u9700\u5B98",
      stone_yurenqishi: "\u9C7C\u4EBA\u9A91\u58EB",
      stone_chidunweishi: "\u6301\u76FE\u536B\u58EB",
      stone_liewangshouwei: "\u5217\u738B\u5B88\u536B",
      stone_longwangpeiou: "\u9F99\u738B\u914D\u5076",
      stone_baoweizhe: "\u4FDD\u536B\u8005",
      stone_guiqishi: "\u9F9F\u9A91\u58EB",
      stone_shenmiqishou: "\u795E\u79D8\u9A91\u624B",
      stone_shixiangweishi: "\u77F3\u50CF\u536B\u58EB",
      stone_xuefanzhanshi: "\u8840\u5E06\u6218\u58EB",
      stone_xunmashi: "\u8BAD\u9A6C\u5E08",
      paladin_baowei: "\u4FDD\u536B",
      paladin_baowei_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u968F\u4ECE\u83B7\u5F971\u70B9\u62A4\u7532\u3002",
      paladin_tuxi: "\u5410\u606F",
      paladin_tuxi_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u4E3A\u7EA2\u8272\uFF0C\u5219\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      paladin_miying: "\u79D8\u5F71",
      paladin_miying_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u4F9D\u6B21\u5C06\u724C\u5806\u4E2D\u7684\u6240\u6709\u4E0D\u91CD\u540D\u7684\u5224\u5B9A\u724C\u7F6E\u5165\u654C\u65B9\u4E3B\u5C06\u7684\u5224\u5B9A\u533A\u3002",
      paladin_huashi: "\u5316\u77F3",
      paladin_huashi_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u5C06\u4E00\u540D\u5176\u4ED6\u968F\u4ECE\u7684\u4F53\u529B\u503C\u53CA\u4F53\u529B\u4E0A\u9650\u53D8\u4E3A2\u3002",
      paladin_jinghua: "\u51C0\u5316",
      paladin_jinghua_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5BF9\u6240\u6709\u624B\u724C\u6570\u5927\u4E8E1\u7684\u968F\u4ECE\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
      paladin_moma: "\u79E3\u9A6C",
      paladin_moma2: "\u79E3\u9A6C",
      paladin_moma_info: "\u6240\u6709\u53CB\u65B9\u65B0\u5175\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+1\u3002",
      paladin_zhaohuan: "\u53EC\u5524",
      paladin_zhaohuan2: "\u53EC\u5524",
      paladin_zhaohuan_info: "\u4F60\u51FA\u573A\u540E\uFF0C\u4F60\u7684\u4E3B\u5C06\u5728\u4F7F\u7528\u4E0B\u4E00\u5F20\u968F\u4ECE\u724C\u65F6\u83B7\u5F97\u4E24\u70B9\u884C\u52A8\u503C\u3002",
      paladin_shouwei: "\u5B88\u536B",
      paladin_shouwei_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u4F60\u7684\u4E3B\u5C06\u56DE\u590D2\u70B9\u4F53\u529B\u503C\u3002",
      paladin_chidun: "\u6301\u76FE",
      paladin_chidun_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE5\u5F03\u7F6E\u5BF9\u65B9\u4E00\u540D\u968F\u4ECE\u7684\u6240\u6709\u724C\u3002",
      paladin_buji: "\u8865\u7ED9",
      paladin_buji_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u6240\u6709\u53CB\u65B9\u65B0\u5175\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E24\u5F20\u724C\u3002",
      paladin_hudun: "\u62A4\u76FE",
      paladin_hudun_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u83B7\u5F971\u70B9\u62A4\u7532\u503C\u3002",
      paladin_zhaochao: "\u62DB\u6F6E",
      paladin_zhaochao_info: "\u6BCF\u5F53\u4F60\u7684\u4E3B\u5C06\u4F7F\u7528\u4E00\u6B21\u82F1\u96C4\u6280\u80FD\uFF0C\u4FBF\u6478\u4E24\u5F20\u724C\u3002",
      stone_shifazhe: "\u55DC\u6CD5\u8005",
      stone_wushixuetu: "\u5DEB\u5E08\u5B66\u5F92",
      stone_shuiyuansu: "\u6C34\u5143\u7D20",
      stone_falifulong: "\u6CD5\u529B\u6D6E\u9F99",
      stone_yingxiongzhihun: "\u82F1\u96C4\u4E4B\u9B42",
      stone_huoyao: "\u706B\u5996",
      stone_aoshushi: "\u5965\u672F\u5E08",
      stone_faqishi: "\u6CD5\u9A91\u58EB",
      stone_fuhuokaijia: "\u590D\u6D3B\u94E0\u7532",
      stone_kaodalalong: "\u8003\u8FBE\u62C9\u9F99",
      stone_yanshushi: "\u708E\u672F\u58EB",
      stone_xulingwushi: "\u865A\u7075\u5DEB\u5E08",
      mage_aoshu: "\u5965\u672F",
      mage_aoshu_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5C06\u4E00\u5F20\u5965\u672F\u667A\u6167\u7F6E\u5165\u4E3B\u5C06\u7684\u624B\u724C\u3002",
      mage_jili: "\u6FC0\u52B1",
      mage_jili_info: "\u6BCF\u5F53\u4E3B\u5C06\u4F7F\u7528\u4E00\u6B21\u804C\u4E1A\u6280\u80FD\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
      mage_gushou: "\u56FA\u5B88",
      mage_gushou_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u53D7\u5230\u591A\u4E8E1\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u5176\u4F59\u4F24\u5BB3\u3002",
      mage_yufa: "\u9A6D\u6CD5",
      mage_yufa_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u4F7F\u7528\u4E00\u6B21\u804C\u4E1A\u6280\u80FD\uFF0C\u4EE4\u5176\u83B7\u5F971\u70B9\u884C\u52A8\u503C\u3002",
      mage_yanshu: "\u708E\u672F",
      mage_yanshu_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u9020\u6210X\u70B9\u706B\u7130\u4F24\u5BB3\uFF0C\u968F\u673A\u5206\u914D\u5230\u654C\u65B9\u968F\u4ECE\u4E0A\uFF0CX\u4E3A\u5DF1\u65B9\u4E3B\u5C06\u88C5\u5907\u533A\u5185\u88C5\u5907\u724C\u7684\u6570\u91CF\u3002",
      mage_pingxu: "\u51AF\u865A",
      mage_pingxu_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u4ECE\u4E09\u5F20\u968F\u673A\u6CD5\u672F\u724C\u4E2D\u9009\u62E9\u4E00\u5F20\u52A0\u5165\u624B\u724C\u3002",
      mage_shifa: "\u55DC\u6CD5",
      mage_shifa_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5C06\u4E00\u5F20\u968F\u673A\u6CD5\u672F\u724C\u7F6E\u5165\u53CC\u65B9\u4E3B\u5C06\u7684\u624B\u724C\u3002",
      mage_minghuo: "\u51A5\u706B",
      mage_minghuo_info: "\u4F60\u7684\u4E3B\u5C06\u7684\u804C\u4E1A\u6280\u80FD\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
      mage_tunfa: "\u541E\u6CD5",
      mage_tunfa_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u4F7F\u7528\u4E00\u5F20\u6CD5\u672F\u724C\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
      mage_lieyan: "\u70C8\u7130",
      mage_lieyan_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u4F7F\u7528\u4E00\u5F20\u6CD5\u672F\u724C\uFF0C\u5BF9\u4E00\u540D\u968F\u673A\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      mage_zhufa: "\u52A9\u6CD5",
      mage_zhufa_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u4F7F\u7528\u4E00\u5F20\u6CD5\u672F\u724C\uFF0C\u4EE4\u5176\u83B7\u5F971\u70B9\u884C\u52A8\u503C\u3002",
      mage_bingdong: "\u51B0\u51BB",
      mage_bingdong_info: "\u6BCF\u5F53\u4F60\u5BF9\u4E00\u4E2A\u968F\u4ECE\u9020\u6210\u4F24\u5BB3\uFF0C\u8BE5\u968F\u4ECE\u5C06\u6B66\u5C06\u724C\u7FFB\u81F3\u80CC\u9762\u3002",
      stone_caoyuanshi: "\u8349\u539F\u72EE",
      stone_leiouke: "\u96F7\u6B27\u514B",
      stone_misha: "\u7C73\u838E",
      stone_huofu: "\u970D\u5F17",
      stone_jiewangzhu: "\u7ED3\u7F51\u86DB",
      stone_xunshoushi: "\u9A6F\u517D\u5E08",
      stone_senlinlang: "\u68EE\u6797\u72FC",
      stone_tujiu: "\u79C3\u9E6B",
      stone_muyangren: "\u7267\u7F8A\u4EBA",
      stone_jujishou: "\u72D9\u51FB\u624B",
      stone_damoshatuo: "\u5927\u6F20\u6C99\u9A7C",
      stone_huangjialeixiang: "\u7687\u5BB6\u96F7\u8C61",
      hunter_jiewang: "\u7ED3\u7F51",
      hunter_jiewang_info: "\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u83B7\u5F97\u4E00\u5F20\u968F\u673A\u91CE\u517D\u724C\u3002",
      hunter_xunshou: "\u9A6F\u517D",
      hunter_xunshou_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u53CB\u65B9\u968F\u4ECE\u4EE4\u5176\u589E\u52A01\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\uFF0C\u6478\u4E24\u5F20\u724C\u5E76\u83B7\u5F97\u5632\u8BBD\u3002",
      hunter_nuhou: "\u6012\u543C",
      hunter_nuhou_info: "\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u5BF9\u6240\u6709\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      hunter_zhanhuo: "\u6218\u706B",
      hunter_zhanhuo2: "\u6218\u706B",
      hunter_zhanhuo_info: "\u5176\u4ED6\u53CB\u65B9\u968F\u4ECE\u6478\u724C\u9636\u6BB5\u7684\u6478\u724C\u6570+1\u3002",
      hunter_qunxi: "\u7FA4\u88AD",
      hunter_qunxi_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u6240\u6709\u53CB\u65B9\u968F\u4ECE\u6478\u4E00\u5F20\u724C\u3002",
      hunter_mishi: "\u89C5\u98DF",
      hunter_mishi_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u53EC\u5524\u4E00\u4E2A\u968F\u4ECE\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
      hunter_dusha: "\u6E21\u6C99",
      hunter_dusha_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u4EE4\u53CC\u65B9\u4E3B\u5C06\u5404\u968F\u673A\u4F7F\u7528\u4E00\u5F20\u724C\u5E93\u4E2D\u76841\u8D39\u968F\u4ECE\u724C\uFF08\u4E0D\u8BA1\u5165\u884C\u52A8\u503C\u6D88\u8017\uFF09\u3002",
      hunter_chuanlin: "\u7A7F\u6797",
      hunter_chuanlin_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u5C55\u793A\u724C\u5E93\u4E2D\u7684\u4E00\u5F20\u968F\u673A\u968F\u4ECE\u724C\u5E76\u83B7\u5F97\u4E4B\u3002",
      hunter_muyang: "\u7267\u7F8A",
      hunter_muyang_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u968F\u673A\u53EC\u5524\u4E00\u4E2A\u884C\u52A8\u503C\u6D88\u8017\u4E3AX\u7684\u968F\u4ECE\uFF0CX\u4E3A\u5176\u4ED6\u53CB\u65B9\u968F\u4ECE\u6570\u3002",
      hunter_juji: "\u72D9\u51FB",
      hunter_juji_info: "\u4F60\u7684\u804C\u4E1A\u6280\u80FD\u53EF\u4EE5\u6307\u5B9A\u968F\u4ECE\u4E3A\u76EE\u6807\u3002",
      stone_baoqishi: "\u8C79\u9A91\u58EB",
      stone_conglinshouwei: "\u4ECE\u6797\u5B88\u536B",
      stone_baohuzhishu: "\u4FDD\u62A4\u4E4B\u6811",
      stone_kuangyedoushi: "\u72C2\u91CE\u6597\u58EB",
      stone_liebao: "\u730E\u8C79",
      stone_zongxiong: "\u68D5\u718A",
      stone_renyaqishi: "\u5203\u7259\u9A91\u58EB",
      stone_conglinxiaoshou: "\u4E1B\u6797\u67AD\u517D",
      stone_huangyeqishi: "\u8352\u91CE\u9A91\u58EB",
      stone_xunmenglong: "\u8FC5\u731B\u9F99",
      stone_lindishuyao: "\u6797\u5730\u6811\u5996",
      stone_huoshanxiemu: "\u706B\u5C71\u90AA\u6728",
      druid_renya: "\u5203\u7259",
      druid_renya_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u4EE4\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u5C06\u6B66\u5C06\u724C\u7FFB\u81F3\u6B63\u9762\uFF0C\u6216\u4EE4\u4F60\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97\u6280\u80FD\u6F5C\u884C\u3002",
      druid_yuehuo: "\u6708\u706B",
      druid_yuehuo_info: "\u6240\u6709\u9526\u56CA\u724C\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
      druid_qicheng: "\u9A91\u4E58",
      druid_qicheng_info: "\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u968F\u673A\u53EC\u5524\u4E00\u4E2A\u884C\u52A8\u6D88\u8017\u4E3A1\u7684\u968F\u4ECE\u3002",
      druid_chicheng: "\u9A70\u9A8B",
      druid_chicheng_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u83B7\u5F97X\u70B9\u884C\u52A8\u503C\uFF0CX\u4E3A\u5176\u4ED6\u53CB\u65B9\u968F\u4ECE\u6570\u3002",
      druid_yeyou: "\u591C\u6E38",
      druid_yeyou_info: "\u53CC\u65B9\u4E3B\u5C06\u5404\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u3002",
      druid_juhuo: "\u4E3E\u706B",
      druid_juhuo_info: "\u5DF1\u65B9\u4E3B\u5C06\u56DE\u5408\u5185\uFF0C\u6BCF\u6709\u4E00\u540D\u968F\u4ECE\u6B7B\u4EA1\uFF0C\u4EE4\u5DF1\u65B9\u4E3B\u5C06\u83B7\u5F971\u70B9\u884C\u52A8\u503C\u3002",
      stone_chongfeng: "\u51B2\u950B",
      stone_chongfeng_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u7ACB\u5373\u5C06\u6B66\u5C06\u724C\u7FFB\u81F3\u6B63\u9762\u3002",
      druid_nuhuo: "\u6012\u706B",
      druid_nuhuo_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u4F7F\u7528\u4E00\u6B21\u804C\u4E1A\u6280\u80FD\uFF0C\u4FBF\u5BF9\u4E00\u540D\u968F\u673A\u654C\u4EBA\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      druid_chengzhang: "\u6210\u957F",
      druid_chengzhang2: "\u6210\u957F",
      druid_chengzhang_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u83B7\u5F971\u70B9\u884C\u52A8\u503C\uFF1B\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u9700\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002",
      druid_huwei: "\u62A4\u536B",
      druid_huwei_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u5BF9\u4E00\u540D\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u6216\u5F03\u7F6E\u4E00\u540D\u968F\u4ECE\u7684\u6240\u6709\u724C\u5E76\u5C06\u5176\u4F53\u529B\u4E0A\u9650\u6539\u4E3A2\u3002",
      stone_fachao: "\u6CD5\u6F6E\u56FE\u817E",
      stone_tutengyongshi: "\u56FE\u817E\u52C7\u58EB",
      stone_huoshe: "\u706B\u820C\u56FE\u817E",
      stone_huoyuansu: "\u706B\u5143\u7D20",
      stone_tuyuansu: "\u571F\u5143\u7D20",
      stone_xuejuren: "\u7A74\u5C45\u4EBA",
      stone_huoli: "\u6D3B\u529B\u56FE\u817E",
      stone_tutengshi: "\u56FE\u817E\u5E08",
      stone_shachuisaman: "\u7802\u69CC\u8428\u6EE1",
      stone_huoyanweishi: "\u706B\u7130\u536B\u58EB",
      stone_wanshiyuansu: "\u987D\u77F3\u5143\u7D20",
      stone_shalinxingzhe: "\u7802\u9CDE\u884C\u8005",
      shaman_anhun: "\u6697\u9B42",
      shaman_anhun_info: "\u6BCF\u5F53\u4E00\u540D\u53CB\u65B9\u968F\u4ECE\u6B7B\u4EA1\uFF0C\u4EE4\u4E3B\u5C06\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u3002",
      shaman_zoushi: "\u8D70\u77F3",
      shaman_zoushi_info: "\u6BCF\u5F53\u5DF1\u65B9\u4E3B\u5C06\u4F7F\u7528\u4E00\u5F20\u968F\u4ECE\u724C\uFF0C\u5BF9\u4E00\u540D\u968F\u673A\u654C\u65B9\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      shaman_zhuhuo: "\u9010\u706B",
      shaman_zhuhuo_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u64781~3\u5F20\u724C\u3002",
      shaman_peiyu: "\u57F9\u80B2",
      shaman_peiyu_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u589E\u52A0X\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\uFF0CX\u4E3A\u53CB\u65B9\u56FE\u817E\u6570\u3002",
      shaman_huoli: "\u6D3B\u529B",
      shaman_huoli_info: "\u5DF1\u65B9\u4E3B\u5C06\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u5176\u83B7\u5F971\u70B9\u884C\u52A8\u503C\u3002",
      shaman_xueju: "\u7A74\u5C45",
      shaman_xueju_info: "\u6BCF\u5F53\u5DF1\u4E3B\u5C06\u4F7F\u7528\u4E00\u5F20\u968F\u4ECE\u724C\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
      shaman_huoxi: "\u706B\u88AD",
      shaman_huoxi_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE5\u5BF9\u5BF9\u65B9\u4E00\u540D\u968F\u4ECE\u9020\u62102\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      shaman_fachao: "\u6CD5\u6F6E",
      shaman_fachao_info: "\u5DF1\u65B9\u4E3B\u5C06\u5728\u5176\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u9636\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      shaman_huoshe: "\u706B\u820C",
      shaman_huoshe_info: "\u5176\u4ED6\u53CB\u65B9\u968F\u4ECE\u9020\u6210\u7684\u4F24\u5BB3\u59CB\u7EC8+1\u3002",
      shaman_jili: "\u6FC0\u52B1",
      shaman_jili_info: "\u5DF1\u65B9\u4E3B\u5C06\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u6240\u6709\u53CB\u65B9\u56FE\u817E\u6478\u4E00\u5F20\u724C\u3002",
      shaman_tuteng: "\u56FE\u817E",
      shaman_tuteng_info: "\u4F60\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\u3002",
      shaman_fali: "\u7A7A\u6C14",
      shaman_fali_info: "\u5DF2\u65B9\u4E3B\u5C06\u4F7F\u7528\u7684\u6CD5\u672F\u724C\u4F24\u5BB3+1\u3002",
      shaman_zhiliao: "\u6CBB\u7597",
      shaman_zhiliao_info: "\u5728\u4F60\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4EE4\u6240\u6709\u53CB\u65B9\u968F\u4ECE\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      shaman_zhuore: "\u707C\u70ED",
      shaman_zhuore_info: "\u5DF2\u65B9\u4E3B\u5C06\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u968F\u673A\u654C\u65B9\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      _shaman_skill: "\u56FE\u817E",
      _shaman_skill_info: "\u53EC\u5524\u4E00\u4E2A\u968F\u673A\u56FE\u817E\u3002",
      _mage_skill: "\u706B\u51B2",
      _mage_skill_info: "\u5BF9\u4E00\u540D\u968F\u4ECE\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
      _priest_skill: "\u6CBB\u7597",
      _priest_skill_info: "\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      _priest_skillx: "\u5FC3\u523A",
      _priest_skillx_info: "\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      _warrior_skill: "\u6218\u7532",
      _warrior_skill_info: "\u83B7\u5F971\u70B9\u62A4\u7532\uFF08\u4E0D\u80FD\u8D85\u8FC73\u70B9\uFF09\u3002",
      _warlock_skill: "\u5206\u6D41",
      _warlock_skill_info: "\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E24\u5F20\u724C\u3002",
      _warlock_skillx: "\u70BC\u72F1",
      _warlock_skillx_info: "\u53EC\u5524\u4E00\u4E2A\u5730\u72F1\u706B\u3002",
      _rogue_skill: "\u51FA\u9798",
      _rogue_skill_info: "\u88C5\u5907\u4E00\u628A\u6B66\u5668\u548C\u4E00\u4E2A\u968F\u673A\u975E\u6B66\u5668\u88C5\u5907\u3002",
      _paladin_skill: "\u52A8\u5458",
      _paladin_skill_info: "\u53EC\u5524\u4E00\u540D\u58EB\u5175\u3002",
      _hunter_skill: "\u5C04\u51FB",
      _hunter_skill_info: "\u5BF9\u654C\u65B9\u4E3B\u5C06\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      _druid_skill: "\u731B\u51FB",
      _druid_skill_info: "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u4E0D\u8BA1\u5165\u51FA\u6740\u6B21\u6570\u7684\u3010\u6740\u3011\u3002",
      stone_tuteng1: "\u77F3\u722A\u56FE\u817E",
      stone_tuteng2: "\u707C\u70ED\u56FE\u817E",
      stone_tuteng3: "\u7A7A\u6C14\u56FE\u817E",
      stone_tuteng4: "\u6CBB\u7597\u56FE\u817E",
      stone_xinbing: "\u65B0\u5175",
      stone_zhongshi: "\u4E2D\u58EB",
      stone_zhongshi1: "\u53EB\u56A3",
      stone_zhongshi1_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE5\u5F03\u7F6E\u5BF9\u65B9\u4E00\u540D\u968F\u4ECE\u7684\u6240\u6709\u724C\u3002",
      stone_zhucangzhe: "\u4F2B\u85CF\u8005",
      stone_zhucangzhe1: "\u4F2B\u85CF",
      stone_zhucangzhe1_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE5\u4EE4\u5DF1\u65B9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
      stone_huoqiangshou: "\u706B\u67AA\u624B",
      stone_huoqiangshou1: "\u706B\u67AA",
      stone_huoqiangshou1_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE5\u5BF9\u5BF9\u65B9\u4E00\u540D\u968F\u4ECE\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
      stone_lansaizhanshi: "\u84DD\u816E\u6218\u58EB",
      stone_kutongsiseng: "\u82E6\u75DB\u4F8D\u50E7",
      stone_kutongsiseng1: "\u82E6\u75DB",
      stone_kutongsiseng2: "\u82E6\u75DB",
      stone_kutongsiseng1_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u4E8E\u672C\u7ED3\u675F\u9636\u6BB5\u6478\u4E00\u5F20\u724C\u3002",
      stone_yuanguanying: "\u8FDC\u53E4\u6697\u5F71",
      stone_yuanguanying1: "\u6697\u5F71",
      stone_yuanguanying1_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u89C6\u4E3A\u5BF9\u4E00\u540D\u654C\u65B9\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
      stone_dijieshicong: "\u4F4E\u9636\u4F8D\u4ECE",
      stone_dijieshicong1: "\u6301\u67AA",
      stone_dijieshicong1_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u654C\u65B9\u4E3B\u5C06\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\u3002",
      stone_yaosaishouwei: "\u8981\u585E\u5B88\u536B",
      stone_yaosaishouwei1: "\u5B88\u536B",
      stone_yaosaishouwei1_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+2\u3002",
      stone_famingjia: "\u53D1\u660E\u5BB6",
      stone_famingjia1: "\u53D1\u660E",
      stone_famingjia1_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u6478\u4E24\u5F20\u724C\u3002",
      stone_chilundashi: "\u9F7F\u8F6E\u5927\u5E08",
      stone_chilundashi1: "\u9F7F\u8F6E",
      stone_chilundashi2: "\u9F7F\u8F6E",
      stone_chilundashi1_info: "\u4F60\u51FA\u573A\u540E\u7684\u7B2C\u4E00\u4E2A\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+1\u3002",
      stone_hanguangzhizhe: "\u5BD2\u5149\u667A\u8005",
      stone_hanguangzhizhe1: "\u5BD2\u5149",
      stone_hanguangzhizhe1_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u6240\u6709\u5176\u4ED6\u968F\u4ECE\u5404\u6478\u4E00\u5F20\u724C\u3002",
      stone_aihaozhihun: "\u54C0\u568E\u4E4B\u9B42",
      stone_aihaozhihun1: "\u54C0\u568E",
      stone_aihaozhihun1_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u654C\u65B9\u968F\u4ECE\u5F03\u7F6E\u6240\u6709\u724C\u3002",
      stone_fennuxiaoji: "\u6124\u6012\u5C0F\u9E21",
      stone_fennuxiaoji1: "\u66B4\u6012",
      stone_fennuxiaoji1_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
      stone_juxingchanchu: "\u5DE8\u578B\u87FE\u870D",
      stone_juxingchanchu1: "\u6BD2\u6DB2",
      stone_juxingchanchu1_info: "\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u5DF1\u65B9\u4E3B\u5C06\u53EF\u4EE4\u4E00\u540D\u654C\u65B9\u968F\u4ECE\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      stone_shishigui: "\u98DF\u5C38\u9B3C",
      stone_shishigui1: "\u98DF\u5C38",
      stone_shishigui1_info: "\u4F60\u6B7B\u4EA1\u540E\uFF0C\u573A\u4E0A\u6240\u6709\u5176\u4ED6\u968F\u4ECE\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      stone_wuyi: "\u5DEB\u533B",
      stone_langren: "\u72FC\u4EBA",
      stone_qianxing: "\u6F5C\u884C",
      stone_qianxing_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u83B7\u5F97\u6F5C\u884C\u76F4\u5230\u4E0B\u4E00\u56DE\u5408\u5F00\u59CB\u3002",
      stone_mingguangjisi: "\u660E\u5149\u796D\u53F8",
      stone_nianqingjisi: "\u5E74\u8F7B\u796D\u53F8",
      stone_zhufu: "\u795D\u798F",
      stone_zhufu_info: "\u5DF1\u65B9\u4E3B\u5C06\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u4EE4\u4E00\u540D\u968F\u673A\u7684\u53D7\u4F24\u53CB\u65B9\u968F\u4ECE\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      stone_aomishouwei: "\u5965\u79D8\u5B88\u536B",
      stone_yanjingshe: "\u773C\u955C\u86C7",
      stone_yanjingshe1: "\u6BD2\u566C",
      stone_yanjingshe1_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u82E5\u654C\u65B9\u968F\u4ECE\u6570\u4E0D\u5C11\u4E8E\u5DF1\u65B9\uFF0C\u5219\u968F\u673A\u6740\u6B7B\u4E00\u540D\u968F\u4ECE\u3002",
      stone_zhiyuzhe: "\u6CBB\u6108\u8005",
      stone_zhiyu: "\u6CBB\u6108",
      stone_zhiyu_info: "\u4F60\u51FA\u573A\u65F6\uFF0C\u4EE4\u6240\u6709\u53CB\u65B9\u968F\u4ECE\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
      stone_mafengzhuru: "\u9EBB\u98CE\u4F8F\u5112",
      stone_mafengzhuru1: "\u9EBB\u98CE",
      stone_mafengzhuru1_info: "\u6740\u6B7B\u4F60\u7684\u968F\u4ECE\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      stone_fatiaozhuru: "\u53D1\u6761\u4F8F\u5112",
      stone_fatiaozhuru1: "\u53D1\u6761",
      stone_fatiaozhuru1_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
      stonesha: "\u8FDB\u653B",
      stonesha_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u88C5\u5907\u724C\u5747\u89C6\u4E3A\u3010\u6740\u3011\u3002",
      stoneshan: "\u683C\u6321",
      stoneshan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u968F\u4ECE\u548C\u6CD5\u672F\u724C\u5747\u89C6\u4E3A\u95EA\u3002",
      stonecharacter: "\u968F\u4ECE",
      spell_shengerpingdeng: "\u751F\u800C\u5E73\u7B49",
      spell_shengerpingdeng_info: "\u5C06\u6240\u6709\u968F\u4ECE\u4F53\u529B\u4E0A\u9650\u964D\u4E3A1\u3002",
      spell_jingshenkongzhi: "\u7CBE\u795E\u63A7\u5236",
      spell_jingshenkongzhi_info: "\u5C06\u4E00\u540D\u654C\u65B9\u968F\u4ECE\u5438\u6536\u4E3A\u5DF1\u65B9\u3002",
      spell_anyingkuangluan: "\u6697\u5F71\u72C2\u4E71",
      spell_anyingkuangluan_info: "\u5C06\u4E00\u540D\u624B\u724C\u6570\u4E0D\u8D85\u8FC71\u7684\u654C\u65B9\u968F\u4ECE\u5438\u6536\u4E3A\u5DF1\u65B9\uFF0C\u5E76\u4EE4\u5176\u4E8E\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u540E\u6B7B\u4EA1\u3002",
      spell_anyingkuangluan_die: "\u6697\u5F71\u72C2\u4E71",
      spell_anyingkuangluan_die_info: "\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u540E\u6B7B\u4EA1\u3002",
      spell_binghuan: "\u51B0\u73AF",
      spell_binghuan_info: "\u5C06\u573A\u4E0A\u6240\u6709\u968F\u4ECE\u7FFB\u9762\u3002",
      spell_morizaihuo: "\u672B\u65E5\u707E\u7978",
      spell_morizaihuo_info: "\u4EE4\u573A\u4E0A\u6240\u6709\u968F\u4ECE\u7ACB\u5373\u6B7B\u4EA1\uFF0C\u56DE\u590D2\u70B9\u4F53\u529B\u3002",
      spell_zhiliaozhichu: "\u6CBB\u7597\u4E4B\u89E6",
      spell_zhiliaozhichu_info: "\u4EE4\u76EE\u6807\u968F\u4ECE\u6062\u590D\u6240\u6709\u4F53\u529B\u503C\u5E76\u83B7\u5F97\u5632\u8BBD\u3002",
      lschaofeng: "\u5632\u8BBD",
      lschaofeng_info: "\u540C\u9635\u8425\u7684\u65E0\u5632\u8BBD\u89D2\u8272\u4E0D\u80FD\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u3002",
      spell_wangzhezhufu: "\u738B\u8005\u795D\u798F",
      spell_wangzhezhufu_info: "\u4EE4\u4E00\u540D\u968F\u4ECE\u589E\u52A02\u70B9\u4F53\u529B\u548C\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E24\u5F20\u724C\u3002",
      spell_diyulieyan: "\u5730\u72F1\u70C8\u7130",
      spell_diyulieyan_info: "\u6240\u6709\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
      spell_chenmo: "\u6C89\u9ED8",
      spell_chenmo_info: "\u5F03\u7F6E\u4E00\u540D\u968F\u4ECE\u7684\u6240\u6709\u724C\uFF0C\u5E76\u4EE4\u5176\u4F53\u529B\u4E0A\u9650\u51CF\u81F32\u3002",
      spell_zhiliaoshui: "\u6CBB\u7597\u6C34",
      spell_zhiliaoshui_info: "\u51FA\u724C\u9636\u6BB5\u5BF9\u81EA\u5DF1\u4F7F\u7528\uFF0C\u6062\u590D2\u70B9\u4F53\u529B\u503C\uFF1B\u6216\u4E8E\u6FD2\u6B7B\u9636\u6BB5\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u76EE\u6807\u6062\u590D1\u70B9\u4F53\u529B\u3002",
      spell_yanmie: "\u6781\u6076\u4E4B\u5492",
      spell_yanmie_info: "\u4EA4\u6362\u4F60\u4E0E\u654C\u65B9\u4E3B\u5C06\u7684\u88C5\u5907\u533A\uFF0C\u5E76\u6478\u82E5\u5E72\u5F20\u724C\u76F4\u5230\u4F60\u7684\u624B\u724C\u6570\u4E0E\u654C\u65B9\u4E3B\u5C06\u76F8\u7B49\u3002",
      spell_xiaoshi: "\u6D88\u5931",
      spell_xiaoshi_info: "\u4EE4\u654C\u65B9\u4E3B\u5C06\u5C06\u6240\u6709\u88C5\u5907\u533A\u5185\u7684\u724C\u6536\u5165\u624B\u724C\uFF0C\u5E76\u5F03\u7F6E\u5176\u82E5\u5E72\u5F20\u624B\u724C\uFF0C\u76F4\u5230\u5176\u624B\u724C\u6570\u4E0E\u4F60\u76F8\u7B49\u3002",
      stonecard: "\u6CD5\u672F",
      mode_stone_card_config: "\u7089\u77F3\u6A21\u5F0F",
      mode_stone_character_config: "\u7089\u77F3\u6A21\u5F0F"
    },
    help: {
      \u7089\u77F3\u6A21\u5F0F: '<div style="margin:10px">\u6784\u7B51</div><ul style="margin-top:0"><li>\u70B9\u51FB\u53F3\u4E0A\u89D2\u7684\u5361\u7EC4\u7BA1\u7406\u6784\u5EFA\u5361\u7EC4<li>\u4E00\u5957\u5361\u7EC4\u517130\u5F20\u724C\uFF0C\u7531\u6CD5\u672F\u548C\u968F\u4ECE\u724C\u6784\u6210\uFF0C\u6BCF\u4E2A\u540C\u540D\u5361\u724C\u6700\u591A\u5E26\u4E24\u5F20<li>\u5361\u7EC4\u7BA1\u7406\u5668\u4E2D\uFF0C\u968F\u4ECE\u53F3\u4E0A\u89D2\u7684x/y\u8868\u793A\u767B\u573A\u72B6\u6001\u4E3Ax\u724Cy\u8840<li>\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u53CC\u65B9\u6478\u4E09\u5F20\u724C\u5E76\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\uFF0C\u5E76\u53EF\u9009\u62E9\u5C06\u624B\u724C\u7F6E\u6362\u4E00\u6B21<li>\u6BCF\u5F53\u4E3B\u5C06\u6478X\u5F20\u724C\u65F6\uFF0C\u82E5X\u81F3\u5C11\u4E3A2\uFF0C\u5219\u5176\u4E2D\u7684X-1\u5F20\u724C\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\uFF0C\u4E00\u5F20\u724C\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97<li>\u6BCF\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5957\u5361\u7EC4\uFF0C\u5361\u7EC4\u7528\u5B8C\u540E\u4F1A\u91CD\u65B0\u8865\u6EE1<li>\u5361\u7EC4\u4E0E\u804C\u4E1A\u7ED1\u5B9A\uFF0C\u6BCF\u4E2A\u804C\u4E1A\u6709\u4E00\u4E2A\u4E13\u5C5E\u6280\u80FD\uFF0C\u6BCF\u56DE\u5408\u9650\u7528\u4E00\u6B21\uFF0C\u6D88\u8017\u4E24\u70B9\u884C\u52A8\u503C</ul><div style="margin:10px">\u804C\u4E1A\u6280\u80FD</div><ul style="margin-top:0"><li>\u796D\u53F8\uFF1A\u53EC\u5524\u4E00\u4E2A\u968F\u673A\u56FE\u817E<li>\u6CD5\u5E08\uFF1A\u5BF9\u4E00\u540D\u968F\u4ECE\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3<li>\u7267\u5E08\uFF1A\u56DE\u590D1\u70B9\u4F53\u529B<li>\u6218\u58EB\uFF1A\u83B7\u5F971\u70B9\u62A4\u7532\uFF08\u4E0D\u80FD\u8D85\u8FC73\u70B9\uFF09<li>\u672F\u58EB\uFF1A\u724C\u5E93\u4E2D\u6478\u4E24\u5F20\u724C<li>\u6F5C\u884C\u8005\uFF1A\u88C5\u5907\u4E00\u628A\u6B66\u5668\u548C\u4E00\u4E2A\u968F\u673A\u975E\u6B66\u5668\u88C5\u5907<li>\u5723\u9A91\u58EB\uFF1A\u53EC\u5524\u4E00\u540D\u58EB\u5175<li>\u730E\u4EBA\uFF1A\u5BF9\u654C\u65B9\u4E3B\u5C06\u9020\u62101\u70B9\u4F24\u5BB3<li>\u5FB7\u9C81\u4F0A\uFF1A\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u4E0D\u8BA1\u5165\u51FA\u6740\u6B21\u6570\u7684\u6740</ul><div style="margin:10px">\u6012\u6C14\u503C</div><ul style="margin-top:0"><li>\u6BCF\u5F53\u53CB\u65B9\u968F\u4ECE\u53D7\u5230\u4F24\u5BB3\u83B7\u5F973\u70B9\u6012\u6C14\u503C\uFF0C\u4E3B\u5C06\u53D7\u5230\u4F24\u5BB3\u83B7\u5F976\u70B9\u6012\u6C14\u503C<li>\u6BCF\u6709\u4E00\u4E2A\u53CB\u65B9\u968F\u4ECE\u6B7B\u4EA1\uFF0C\u83B7\u5F9710\u70B9\u6012\u6C14\u503C\uFF0C\u4E3B\u5C06\u6B7B\u4EA1\u83B7\u5F9720\u70B9\u6012\u6C14\u503C<li>\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u5DF1\u65B9\u968F\u4ECE\u6570\u5C11\u4E8E\u5BF9\u65B9\u4F1A\u83B7\u5F9710X\u70B9\u6012\u6C14\u503C\uFF0CX\u4E3A\u968F\u4ECE\u6570\u4E4B\u5DEE<li>\u6012\u6C14\u503C\u8FBE\u5230100\u65F6\u4E0D\u518D\u589E\u52A0\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u6012\u6C14\u503C\u5DF1\u6EE1\uFF0C\u53EF\u6D88\u8017\u5168\u90E8\u6012\u6C14\u503C\u548C4\u70B9\u884C\u52A8\u503C\u5E76\u53EC\u5524\u4E00\u540D\u4F20\u8BF4\u968F\u4ECE</ul><div style="margin:10px">\u6218\u6597</div><ul style="margin-top:0"><li>\u573A\u4E0A\u6709\u4E24\u540D\u4E3B\u5C06\u8FDB\u884C\u5BF9\u6297\uFF0C\u4E3B\u5C06\u7684\u4F53\u529B\u4E0A\u9650+1<li>\u6E38\u620F\u724C\u5806\u79FB\u9664\u4E86\u4E50\u4E0D\u601D\u8700\u7B49\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u4EE5\u53CA\u5305\u542B\u7FFB\u9762\u529F\u80FD\u7684\u5361\u724C<li>\u4E3B\u5C06\u51FA\u724C\u9636\u6BB5\u7684\u51FA\u724C\u6570\u91CF\uFF08\u884C\u52A8\u503C\uFF09\u6709\u4E0A\u9650\uFF0C\u4ECE1\u5F00\u59CB\u9012\u589E\uFF0C\u540E\u624B\u7684\u9996\u4E2A\u56DE\u5408\u6709\u4E00\u70B9\u989D\u5916\u884C\u52A8\u503C\uFF0C\u88C5\u5907\u724C\u4E0D\u8BA1\u5165\u51FA\u724C\u4E0A\u9650<li>\u6E38\u620F\u6BCF\u8FDB\u884C\u4E00\u8F6E\uFF0C\u4E3B\u5C06\u7684\u51FA\u724C\u4E0A\u9650+1\uFF0C\u76F4\u5230\u589E\u52A0\u81F36<li>\u4F7F\u7528\u968F\u4ECE\u724C\u53EF\u53EC\u5524\u4E00\u4E2A\u968F\u4ECE\uFF0C\u968F\u4ECE\u51FA\u573A\u65F6\u80CC\u9762\u671D\u4E0A\u3002\u6BCF\u4E00\u65B9\u5728\u573A\u7684\u968F\u4ECE\u6570\u4E0D\u80FD\u8D85\u8FC74<li>\u968F\u4ECE\u4E8E\u6478\u724C\u9636\u6BB5\u6478\u724C\u57FA\u6570\u4E3A1\uFF0C\u968F\u4ECE\u7684\u6CD5\u672F\u548C\u968F\u4ECE\u724C\u5747\u89C6\u4E3A\u95EA\uFF0C\u88C5\u5907\u724C\u5747\u89C6\u4E3A\u6740<li>\u968F\u4ECE\u4E0E\u5176\u4ED6\u6240\u6709\u89D2\u8272\u76F8\u4E92\u8DDD\u79BB\u57FA\u6570\u4E3A1<li>\u4E3B\u5C06\u6740\u6B7B\u5BF9\u65B9\u968F\u4ECE\u540E\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u884C\u52A8\u503C\u5E76\u4ECE\u724C\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C\uFF0C\u6740\u6B7B\u5DF1\u65B9\u968F\u4ECE\u65E0\u60E9\u7F5A\uFF0C\u968F\u4ECE\u6740\u6B7B\u968F\u4ECE\u65E0\u6548\u679C<li>\u4E3B\u5C06\u5728\u968F\u4ECE\u6EE1\u5458\u65F6\u53EF\u91CD\u94F8\u968F\u4ECE\u724C\uFF0C\u4F46\u56DE\u5408\u5185\u603B\u7684\u91CD\u94F8\u6B21\u6570\u4E0D\u80FD\u8D85\u8FC73\uFF1B\u82E5\u91CD\u94F8\u7684\u724C\u4E3A\u968F\u4ECE\u724C\u6216\u6CD5\u672F\u724C\uFF0C\u5219\u6478\u724C\u6539\u4E3A\u83B7\u5F97\u4E00\u5F20\u968F\u673A\u6CD5\u672F\u724C<li>\u5632\u8BBD\uFF1A\u82E5\u4E00\u65B9\u9635\u8425\u4E2D\u6709\u5632\u8BBD\u89D2\u8272\uFF0C\u5219\u540C\u9635\u8425\u7684\u65E0\u5632\u8BBD\u89D2\u8272\u4E0D\u4EE5\u80FD\u6210\u4E3A\u6740\u76EE\u6807<li>\u884C\u52A8\u987A\u5E8F\u4E3A\u5148\u4E3B\u5C06\u540E\u968F\u4ECE\u3002\u4E3B\u5C06\u6216\u968F\u4ECE\u6B7B\u4EA1\u540E\u7ACB\u5373\u79FB\u51FA\u6E38\u620F\uFF0C\u4E3B\u5C06\u6B7B\u4EA1\u540E\u66FF\u8865\u767B\u573A\uFF0C\u66FF\u8865\u767B\u573A\u65F6\u64783+X\u5F20\u724C\uFF0CX\u4E3A\u5BF9\u65B9\u5B58\u6D3B\u7684\u968F\u4ECE\u6570\uFF0C\u65E0\u66FF\u8865\u65F6\u6E38\u620F\u7ED3\u675F'
    }
  };
};
export {
  stone_default as default,
  type
};
