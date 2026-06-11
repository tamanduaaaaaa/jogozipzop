const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.scrollto,
		C3.Behaviors.solid,
		C3.Behaviors.Timer,
		C3.Plugins.Keyboard,
		C3.Behaviors.Sin,
		C3.Plugins.Particles,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Keyboard.Cnds.OnKey,
		C3.Plugins.Sprite.Acts.SetMirrored,
		C3.Plugins.Sprite.Acts.Spawn,
		C3.Behaviors.Platform.Cnds.OnJump,
		C3.Plugins.Sprite.Cnds.OnDestroyed
	];
};
self.C3_JsPropNameTable = [
	{Plataforma: 0},
	{CentrarEm: 0},
	{Alien: 0},
	{Sólido: 0},
	{Chao: 0},
	{Cronômetro: 0},
	{Doritos: 0},
	{Teclado: 0},
	{Senóide: 0},
	{Slime: 0},
	{Partículas: 0},
	{PeidoPulo: 0},
	{Limbo: 0},
	{MorteLuz: 0},
	{Chao2: 0},
	{Sprite2: 0},
	{FogueteSpawn: 0},
	{LuaQueMove: 0},
	{ContagemPontos: 0}
];

self.InstanceType = {
	Alien: class extends self.ISpriteInstance {},
	Chao: class extends self.ISpriteInstance {},
	Doritos: class extends self.ISpriteInstance {},
	Teclado: class extends self.IInstance {},
	Slime: class extends self.ISpriteInstance {},
	Partículas: class extends self.IParticlesInstance {},
	PeidoPulo: class extends self.IParticlesInstance {},
	Limbo: class extends self.ISpriteInstance {},
	MorteLuz: class extends self.IParticlesInstance {},
	Chao2: class extends self.ISpriteInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	FogueteSpawn: class extends self.ISpriteInstance {},
	LuaQueMove: class extends self.ISpriteInstance {}
}